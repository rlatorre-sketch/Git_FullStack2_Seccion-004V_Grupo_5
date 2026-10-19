# HuertoHogar (React)

Misma tienda online de HuertoHogar (DSY1104), ahora hecha con **React + JavaScript + Vite + React Bootstrap**.
Sigue funcionando 100% en el frontend: los productos son datos estáticos y los usuarios, reseñas y
descuentos se simulan con `localStorage`.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Para exponerlo fuera del equipo (por ejemplo en una instancia EC2, puerto 5173 abierto en el Security Group):

```bash
npm run dev -- --host 0.0.0.0
```

Otros comandos: `npm run build`, `npm run lint`, `npm test` (Vitest), `npm run coverage`.

## Rutas

| Ruta | Vista |
| --- | --- |
| `/` | Home |
| `/productos`, `/producto/:id` | Catálogo (con filtro) y detalle (`:id` es el código del producto) |
| `/registro`, `/login` | Registro e inicio de sesión (formularios controlados) |
| `/nosotros` | Quiénes somos + mapa de tiendas |
| `/blog`, `/blog/:id` | Blog |
| `/resenas` | Reseñas de productos |
| `/contacto` | Formulario de contacto |
| `/admin` | Panel administrador: resumen |
| `/admin/productos`, `/admin/productos/nuevo`, `/admin/productos/:codigo/editar` | Productos |
| `/admin/usuarios`, `/admin/usuarios/nuevo`, `/admin/usuarios/:correo/editar` | Usuarios |
| `/admin/ventas`, `/admin/descuentos`, `/admin/resenas` | Ventas, descuentos y moderación de reseñas |

## Estructura de `src/`

- `main.jsx` / `App.jsx` - `BrowserRouter`, proveedor de sesión y tabla de rutas
- `components/` - `ProductCard`, `Contador`, layouts (`TiendaLayout`, `AdminLayout`) y piezas reutilizables
- `pages/` y `pages/admin/` - una vista por ruta
- `data/tienda.js` - productos, tiendas, blog y ventas de ejemplo
- `services/storage.js` - "base de datos" en `localStorage` (usuarios, sesión, reseñas, descuentos, productos admin)
- `context/` y `hooks/` - sesión de usuario (`useAuth`) y redirección con retardo
- `utils/` - formato de precios, validaciones de todos los formularios y `validarEdad`

## Contenido de la guía de clases

| Clase | Dónde está |
| --- | --- |
| 1 · Primera tarjeta React | `components/ProductCard.jsx` (props + `useState` con botón *Agregar*) |
| 2 · React en EC2 | Pendiente (se ve después). Ver `npm run dev -- --host 0.0.0.0` arriba |
| 3 · Catálogo responsivo | `pages/Productos.jsx`: `map` + `Row`/`Col xs={12} md={6} lg={4}` |
| 4 · Rutas + formulario | `BrowserRouter`, `/producto/:id` con `useParams`, `pages/Registro.jsx` controlado |
| 5 · Probar un contador | `components/Contador.jsx` y `Contador.test.jsx` |
| 6 · Cobertura + ramas | `utils/validarEdad.js`, su test y `npm run coverage` |

Además hay tests de `ProductCard`, de las validaciones y de las rutas/formularios (`App.test.jsx`).
