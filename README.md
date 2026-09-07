# Git_FullStack2_Seccion-004V_Grupo_5

Proyecto HuertoHogar - Prueba Práctica 1 (DSY1104).

Sitio de tienda online 100% frontend (HTML + Bootstrap 5 + CSS + JavaScript). No hay backend,
base de datos ni pagos reales en esta entrega: los productos son datos estáticos y los
usuarios/reseñas/descuentos se simulan con `localStorage` del navegador.

## Cómo verlo

Basta con abrir `index.html` en el navegador. También se puede levantar un servidor local (por
ejemplo con la extensión Live Server de VS Code, o `npx http-server`) para navegar entre las
vistas sin problemas de rutas.

## Vistas de la tienda

- `index.html` - Home
- `productos.html` / `producto-detalle.html` - Catálogo y detalle de producto
- `registro.html` / `login.html` - Registro e inicio de sesión
- `nosotros.html` - Quiénes somos + mapa de tiendas
- `blog.html` / `blog-detalle.html` - Blog de contenido educativo
- `resenas.html` - Reseñas de productos
- `contacto.html` - Formulario de contacto

## Panel administrador (`admin/`)

- `admin/index.html` - Inicio con resumen
- `admin/productos.html` + `admin/producto-form.html` - Productos
- `admin/usuarios.html` + `admin/usuario-form.html` - Usuarios
- `admin/ventas.html` - Ventas (listado de ejemplo)
- `admin/descuentos.html` - Descuentos
- `admin/resenas.html` - Moderación de reseñas

## Estructura de JS

- `js/data.js` - Datos estáticos (productos, tiendas, blog) y funciones para pintarlos en pantalla
- `js/storage.js` - Manejo de usuarios/sesión/reseñas/descuentos en `localStorage`
- `js/admin.js` - Tablas y acciones del panel administrador
- `js/app.js` - Validaciones de todos los formularios del sitio
