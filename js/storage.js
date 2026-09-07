// Simulacion de "base de datos" usando localStorage (no hay backend en esta entrega)

const CLAVE_USUARIOS = "huertohogar_usuarios";
const CLAVE_SESION = "huertohogar_sesion";
const CLAVE_RESENAS = "huertohogar_resenas";
const CLAVE_DESCUENTOS = "huertohogar_descuentos";
const CLAVE_PRODUCTOS_ADMIN = "huertohogar_productos_admin";

// -------- Usuarios --------

function obtenerUsuarios() {
  return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) || [];
}

function guardarUsuarios(lista) {
  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
}

function obtenerSesion() {
  return JSON.parse(localStorage.getItem(CLAVE_SESION)) || null;
}

function iniciarSesion(usuario) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify({ nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol || "Cliente" }));
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  window.location.href = "index.html";
}

// Pinta en la barra de navegacion si hay una sesion activa
function actualizarAreaUsuario() {
  const area = document.getElementById("areaUsuario");
  if (!area) return;

  const sesion = obtenerSesion();
  if (sesion) {
    area.innerHTML = `
      <li class="nav-item"><span class="nav-link">Hola, ${sesion.nombre}</span></li>
      <li class="nav-item"><a class="nav-link" href="#" id="btnCerrarSesion">Cerrar sesion</a></li>
    `;
    const btn = document.getElementById("btnCerrarSesion");
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        cerrarSesion();
      });
    }
  }
}

// -------- Reseñas --------

function obtenerResenas() {
  const guardadas = JSON.parse(localStorage.getItem(CLAVE_RESENAS));
  if (guardadas) return guardadas;

  // reseñas de ejemplo la primera vez que se abre la vista
  const iniciales = [
    { id: "r1", producto: "Manzanas Fuji", nombre: "Camila R.", calificacion: 5, comentario: "Muy frescas y dulces, llegaron rapido.", estado: "aprobada" },
    { id: "r2", producto: "Miel Organica", nombre: "Pedro S.", calificacion: 4, comentario: "Excelente sabor, un poco cara pero vale la pena.", estado: "aprobada" }
  ];
  localStorage.setItem(CLAVE_RESENAS, JSON.stringify(iniciales));
  return iniciales;
}

function guardarResenas(lista) {
  localStorage.setItem(CLAVE_RESENAS, JSON.stringify(lista));
}

function agregarResena(resena) {
  const lista = obtenerResenas();
  resena.id = "r" + Date.now();
  resena.estado = "pendiente";
  lista.push(resena);
  guardarResenas(lista);
}

// -------- Descuentos --------

function obtenerDescuentos() {
  const guardados = JSON.parse(localStorage.getItem(CLAVE_DESCUENTOS));
  if (guardados) return guardados;

  const iniciales = [
    { codigo: "VERANO10", porcentaje: 10, categoria: "Frutas Frescas", fechaInicio: "2026-01-01", fechaFin: "2026-03-31" },
    { codigo: "ORGANICO15", porcentaje: 15, categoria: "Productos Organicos", fechaInicio: "2026-02-01", fechaFin: "2026-04-30" }
  ];
  localStorage.setItem(CLAVE_DESCUENTOS, JSON.stringify(iniciales));
  return iniciales;
}

function guardarDescuentos(lista) {
  localStorage.setItem(CLAVE_DESCUENTOS, JSON.stringify(lista));
}

// -------- Productos (version editable para el panel admin) --------
// Se parte con el mismo listado de js/data.js y desde ahi el admin puede editarlo.

function obtenerProductosAdmin() {
  const guardados = JSON.parse(localStorage.getItem(CLAVE_PRODUCTOS_ADMIN));
  if (guardados) return guardados;

  localStorage.setItem(CLAVE_PRODUCTOS_ADMIN, JSON.stringify(productos));
  return productos;
}

function guardarProductosAdmin(lista) {
  localStorage.setItem(CLAVE_PRODUCTOS_ADMIN, JSON.stringify(lista));
}

document.addEventListener("DOMContentLoaded", actualizarAreaUsuario);
