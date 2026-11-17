# Despliegue de HuertoHogar en EC2 (Spring Boot + React + Nginx)

Sigue el recorrido de las clases 5 y 6: Spring Boot corre como servicio `systemd` en `127.0.0.1:8080` y Nginx entrega
React en el puerto 80 y reenvía `/api/` al backend. El navegador usa `VITE_API_URL=/api` (archivo `frontend/.env.production`).

| Archivo de esta carpeta | Va a | Para qué |
|---|---|---|
| `huertohogar.service` | `/etc/systemd/system/` | Ejecuta el JAR con el perfil `prod` |
| `huertohogar.env.example` | `/home/ubuntu/huertohogar/huertohogar.env` | Clave del admin y secreto JWT (se completa en EC2) |
| `huertohogar-nginx.conf` | `/etc/nginx/sites-available/default` | Sitio estático + proxy `/api/` |
| `huertohogar-web.tar.gz` | `/var/www/huertohogar/` | Frontend compilado (se genera con `npm run build`) |

> Esta configuración **reemplaza el sitio `default` de Nginx**. Si en la misma instancia sigue publicada la
> biblioteca de las clases, se sobrescribe.

## Paso 0. Preparar los artefactos (Windows, raíz del proyecto)
```bat
cd backend
mvn clean package
cd ..
cd frontend
npm ci
npm run build
cd ..
tar -czf despliegue\huertohogar-web.tar.gz -C frontend/dist .
```
Resultado: `backend\target\huertohogar-api-0.0.1-SNAPSHOT.jar` y `despliegue\huertohogar-web.tar.gz`.

## Paso 1. Instancia en AWS (consola)
Ubuntu Server 24.04 con IPv4 pública. Grupo de seguridad: **SSH 22** y **HTTP 80**, ambos desde *Mi IP*.
Anota la IPv4 pública actual (cambia si detienes y reinicias la instancia).

## Paso 2. Entrar por SSH (Windows, Command Prompt)
```bat
set CLAVE=C:\Users\TU_USUARIO\Downloads\curso.pem
set IP_EC2=IP_PUBLICA
ssh -i "%CLAVE%" ubuntu@%IP_EC2%
```

## Paso 3. Instalar Java y Nginx (EC2)
```bash
sudo apt-get update
sudo apt-get install -y openjdk-21-jre-headless nginx
java -version
mkdir -p /home/ubuntu/huertohogar/data /home/ubuntu/web-dist
sudo mkdir -p /var/www/huertohogar
```

## Paso 4. Copiar los archivos (Windows, otra terminal, raíz del proyecto)
```bat
set CLAVE=C:\Users\TU_USUARIO\Downloads\curso.pem
set IP_EC2=IP_PUBLICA
scp -i "%CLAVE%" backend\target\huertohogar-api-0.0.1-SNAPSHOT.jar ubuntu@%IP_EC2%:/home/ubuntu/huertohogar/app.jar
scp -i "%CLAVE%" despliegue\huertohogar.service despliegue\huertohogar.env.example despliegue\huertohogar-nginx.conf despliegue\huertohogar-web.tar.gz ubuntu@%IP_EC2%:/home/ubuntu/
```

## Paso 5. Credenciales del servicio (EC2)
```bash
openssl rand -base64 32
cp /home/ubuntu/huertohogar.env.example /home/ubuntu/huertohogar/huertohogar.env
nano /home/ubuntu/huertohogar/huertohogar.env
chmod 600 /home/ubuntu/huertohogar/huertohogar.env
```
Reemplaza `ADMIN_PASSWORD` por una clave exclusiva del laboratorio y `JWT_SECRET_BASE64` por el valor que entregó
`openssl`. Sin esas variables el perfil `prod` no arranca (a propósito).

## Paso 6. Iniciar el backend (EC2)
```bash
sudo cp /home/ubuntu/huertohogar.service /etc/systemd/system/huertohogar.service
sudo systemctl daemon-reload
sudo systemctl enable --now huertohogar
sudo systemctl status huertohogar --no-pager
sudo journalctl -u huertohogar -n 30 --no-pager
curl -i http://127.0.0.1:8080/api/productos
curl -i http://127.0.0.1:8080/api/usuarios
```
Esperado: servicio `active`, productos **200** con el catálogo y usuarios **401** (sin token).

## Paso 7. Publicar el frontend (EC2)
```bash
tar -xzf /home/ubuntu/huertohogar-web.tar.gz -C /home/ubuntu/web-dist
sudo rm -rf /var/www/huertohogar/*
sudo cp -r /home/ubuntu/web-dist/. /var/www/huertohogar/
sudo chmod -R a+rX /var/www/huertohogar
ls -lh /var/www/huertohogar/index.html
```

## Paso 8. Configurar y activar Nginx (EC2)
```bash
sudo cp /home/ubuntu/huertohogar-nginx.conf /etc/nginx/sites-available/default
sudo nginx -t
sudo systemctl enable --now nginx
sudo systemctl reload nginx
curl -i http://127.0.0.1/api/productos
```
`nginx -t` debe decir *successful* y el `curl` debe devolver el catálogo (200) pasando por el puerto 80.

## Paso 9. Probar la web (navegador)
Abre `http://IP_PUBLICA`. Comprueba:
1. El catálogo carga y `/producto/1` sigue abriendo al recargar (F5).
2. Registro de un cliente `@duocuc.cl` → agregar al carrito → finalizar compra → *Mis pedidos*.
3. Login con `admin@duocuc.cl` y la `ADMIN_PASSWORD` del servidor → `/admin/pedidos` cambia el estado.
4. F12 → Network: `POST /api/auth/login` 200 y `Authorization: Bearer …` en las llamadas protegidas.

## Actualizar después de un cambio
- **Backend:** `mvn clean package`, `scp` del JAR a `app.jar`, y en EC2 `sudo systemctl restart huertohogar`.
- **Frontend:** `npm run build`, empaquetar de nuevo, `scp`, y repetir el Paso 7.
- Los datos (H2) viven en `/home/ubuntu/huertohogar/data` y se conservan al reiniciar.

## Problemas frecuentes
| Síntoma | Qué revisar |
|---|---|
| La web no abre | IPv4 actual, regla HTTP 80 desde *Mi IP*, `sudo systemctl status nginx` |
| 502 en `/api` | `journalctl -u huertohogar -n 50`, `curl http://127.0.0.1:8080/api/productos` |
| El servicio no inicia | Faltan `ADMIN_PASSWORD` o `JWT_SECRET_BASE64` en `huertohogar.env` |
| Login 401 con la clave correcta | La `ADMIN_PASSWORD` solo se aplica al **crear** el admin; si ya existía en `data/`, bórralo (`rm /home/ubuntu/huertohogar/data/*`) y reinicia |
| Rutas internas dan 404 | Falta `try_files` o no se reemplazó el sitio `default` |
| Todo sigue apuntando a `localhost` | Falta `frontend/.env.production`; recompila y vuelve a copiar `dist` |

> HTTP no cifra la contraseña ni el token. Para uso real se necesita HTTPS.
