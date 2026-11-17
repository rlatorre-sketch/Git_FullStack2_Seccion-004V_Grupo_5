# HuertoHogar API (Spring Boot)

Backend de la tienda HuertoHogar. Sigue el esquema de las guías (Spring Boot 3.5.7, Java 21, Maven, H2, JWT con
`oauth2-resource-server`, springdoc) y organiza cada recurso en **entity, model, repository, service y controller**.

## Requisitos
- JDK 21 o superior y Maven 3.9+
- Frontend de Vite en `http://localhost:5173` (CORS ya configurado)

## Ejecutar (Command Prompt, dentro de `backend/`)
```bat
mvn spring-boot:run
```
- Swagger: http://localhost:8080/swagger-ui/index.html (botón **Authorize** para pegar el token)
- Sin `JWT_SECRET_BASE64` el desarrollo usa una clave aleatoria (los tokens se invalidan al reiniciar).
  Para fijarla: `powershell -NoProfile -Command "$b=New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); [Convert]::ToBase64String($b)"`
  y luego `set JWT_SECRET_BASE64=...` en la misma terminal.

## Usuario administrador inicial
Se crea al iniciar (mismo usuario de prueba del frontend): `admin@duocuc.cl` / `123456`.
Cámbialo con las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`. En el perfil `prod` son obligatorias.

## CRUD y permisos
| Recurso | Ruta | Quién |
|---|---|---|
| Auth | `POST /api/auth/login`, `POST /api/auth/register` | público |
| Roles | `/api/roles` | ADMIN |
| Usuarios | `/api/usuarios` (`GET /me` cualquier sesión) | ADMIN |
| Categorías | `/api/categorias` | GET público, resto ADMIN |
| Productos | `/api/productos` | GET público, resto ADMIN |
| Carritos | `/api/carritos` (`GET /mi-carrito`) | dueño o ADMIN |
| Items del carrito | `/api/carritos/{id}/items` | dueño o ADMIN |
| Pedidos | `/api/pedidos` (`POST /checkout`; `PUT`/`DELETE` solo ADMIN) | dueño o ADMIN |

Los errores devuelven `{"message": "..."}`, igual que espera `getErrorMessage` en React.

## Perfil de producción (EC2)
`application-prod.properties` guarda H2 en `./data/huertohogar`, escucha solo en `127.0.0.1` y desactiva Swagger.
Variables obligatorias: `JWT_SECRET_BASE64` y `ADMIN_PASSWORD`. Empaquetar: `mvn clean package`.
