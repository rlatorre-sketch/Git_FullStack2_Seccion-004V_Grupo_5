# 🌱 HuertoHogar - Tienda Full Stack

Proyecto desarrollado para la evaluación final de **Desarrollo Full Stack II** (Sección 004V - Grupo 5). Es una tienda en línea de insumos y productos para huertos caseros, con frontend en React y backend en Spring Boot.

## 👥 Equipo de Desarrollo (Grupo 5)
- Hans Pinilla
- Rodrigo Latorre
- Joaquin Abarca

## 📁 Estructura del repositorio
| Carpeta | Contenido |
|---|---|
| `frontend/` | Aplicación React (Vite, React Bootstrap, React Router, Axios, Vitest) |
| `backend/` | API REST Spring Boot 3.5 + JPA + H2 + JWT (ver `backend/README.md`) |
| `despliegue/` | Archivos y guía para publicar en EC2 con Nginx (ver `despliegue/README.md`) |
| `codigo_antiguo(primera evaluacion)/` | Versión HTML de la primera evaluación |
| `huertohogar-react/` | Prototipo React anterior |

## 🛠️ Tecnologías Utilizadas
- **Frontend:** Vite + React, React Bootstrap, React Router DOM, Axios y Vitest.
- **Backend:** Spring Boot 3.5.7, Spring Security (JWT con `oauth2-resource-server`), Spring Data JPA, H2 y springdoc (Swagger).

## ⚙️ Características Principales
- **Autenticación JWT:** login y registro contra la API; el token se guarda en `sessionStorage` y se envía como `Authorization: Bearer`.
- **Roles:** `ADMIN` y `CLIENTE`. El panel `/admin` solo es accesible para administradores.
- **Catálogo:** productos y categorías de lectura pública.
- **Carrito y pedidos:** el cliente agrega productos, finaliza la compra (descuenta stock) y ve su historial; el administrador gestiona el estado de los pedidos.
- **7 CRUD en el backend:** Rol, Usuario, Categoría, Producto, Carrito, ItemCarrito y Pedido (cada uno con entity, model, repository, service y controller).
- **Validaciones:** control de stock, formularios y correo institucional (`@duocuc.cl`).

## 🧪 Pruebas Unitarias (Vitest)
El frontend cuenta con 3 pruebas unitarias sobre la lógica de negocio (`frontend/src/utils/validaciones.js`):

1. **Incrementar Cantidad:** al sumar un producto, aumenta pero nunca supera el stock máximo.
2. **Descontar Cantidad:** al restar, disminuye sin bajar de 1 unidad ni a números negativos.
3. **Validación de Correo:** el login acepta únicamente correos `@duocuc.cl`.

## 🚀 Ejecución en local

Requisitos: Node 22+, JDK 21 y Maven 3.9+.

1. **Backend** (terminal en `backend/`):
   ```bash
   mvn spring-boot:run
   ```
   API en `http://localhost:8080` y Swagger en `http://localhost:8080/swagger-ui/index.html`.
   Usuario administrador de prueba: `admin@duocuc.cl` / `123456`.

2. **Frontend** (otra terminal en `frontend/`):
   ```bash
   npm install
   npm run dev
   ```
   Abre `http://localhost:5173`. La URL de la API se configura en `frontend/.env.local` (`VITE_API_URL=http://localhost:8080/api`).

3. **Pruebas del frontend:**
   ```bash
   npm run test
   ```

## ☁️ Despliegue en AWS EC2
Sigue `despliegue/README.md`: el backend corre como servicio `systemd` y Nginx publica el frontend y reenvía `/api/`.
Las credenciales (clave del administrador y secreto JWT) se definen **solo en el servidor**, en `huertohogar.env`; nunca se escriben en el repositorio.
