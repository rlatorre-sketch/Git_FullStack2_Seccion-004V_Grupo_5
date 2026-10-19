# 🌱 HuertoHogar - Tienda React

Proyecto desarrollado para la evaluación final de **Desarrollo Full Stack II** (Sección 004V - Grupo 5) Es una carcasa funcional de una tienda en línea enfocada en la venta de insumos y productos para huertos caseros.

## 👥 Equipo de Desarrollo (Grupo 5)
- Hans Pinilla
- Rodrigo Latorre
- Joaquin Abarca

## 🛠️ Tecnologías Utilizadas
- **Vite + React:** Motor y biblioteca principal del proyecto.
- **React Bootstrap:** Componentes visuales y sistema de grillas responsivo.
- **React Router DOM:** Enrutamiento dinámico y navegación sin recarga de página (`useParams`, `Outlet`).
- **Vitest:** Entorno de ejecución para pruebas unitarias.

## ⚙️ Características Principales
- **Persistencia de Datos:** Uso de `localStorage` para almacenar productos y usuarios registrados. Uso de `sessionStorage` para mantener activa la sesión del usuario.
- **Vistas Públicas:** Catálogo de productos, detalle individual dinámico, formulario de registro y login.
- **Administración Privada:** Panel protegido para listar, agregar (mediante URL de imágenes) y eliminar productos.
- **Validaciones:** Control de stock, validación de formularios y restricción de acceso exclusivo con correo institucional (`@duocuc.cl`).

## 🧪 Pruebas Unitarias (Vitest)
El proyecto cuenta con 3 pruebas unitarias enfocadas en la lógica de negocio (`src/utils/validaciones.js`), preparadas para ser defendidas por cada integrante:

1. **Incrementar Cantidad:** Valida que al sumar un producto al carrito, este aumente correctamente pero nunca supere el stock máximo disponible.
2. **Descontar Cantidad:** Valida que al restar un producto, este disminuya correctamente, impidiendo que el cliente baje de 1 unidad o ingrese a números negativos.
3. **Validación de Correo:** Comprueba que el sistema de Login acepte únicamente correos con el dominio `@duocuc.cl`, rechazando dominios externos como Gmail o Hotmail.

## 🚀 Instrucciones de Instalación y Uso

1. Clonar el repositorio y entrar a la carpeta:
   ```bash
   git clone <url-del-repositorio>
   cd Git_FullStack2_Seccion-004V_Grupo_5