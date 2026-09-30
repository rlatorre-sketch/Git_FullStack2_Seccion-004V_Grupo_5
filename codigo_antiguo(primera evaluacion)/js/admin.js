// Funciones del panel administrador: listados en tablas estaticas / localStorage.
// No hay backend ni base de datos real en esta entrega, todo se simula.

// Ventas de ejemplo (no hay carrito/checkout en esta entrega, solo se muestra la vista)
const ventasEjemplo = [
  { id: "V001", cliente: "Camila Rojas", fecha: "2026-08-02", total: 12500, estado: "Entregado" },
  { id: "V002", cliente: "Pedro Silva", fecha: "2026-08-15", total: 8300, estado: "En preparación" },
  { id: "V003", cliente: "Josefa Muñoz", fecha: "2026-08-20", total: 21400, estado: "En camino" },
  { id: "V004", cliente: "Diego Fuentes", fecha: "2026-08-28", total: 5600, estado: "Entregado" }
];

// -------- Home admin (dashboard) --------

function pintarDashboard() {
  const contenedor = document.getElementById("dashboardAdmin");
  if (!contenedor) return;

  const totalProductos = obtenerProductosAdmin().length;
  const totalUsuarios = obtenerUsuarios().length;
  const totalVentas = ventasEjemplo.length;
  const resenasPendientes = obtenerResenas().filter(r => r.estado === "pendiente").length;

  contenedor.innerHTML = `
    <div class="col-md-3 mb-3">
      <div class="card text-center h-100">
        <div class="card-body">
          <h2 class="mb-0">${totalProductos}</h2>
          <p class="text-muted mb-0">Productos</p>
        </div>
      </div>
    </div>
    <div class="col-md-3 mb-3">
      <div class="card text-center h-100">
        <div class="card-body">
          <h2 class="mb-0">${totalUsuarios}</h2>
          <p class="text-muted mb-0">Usuarios registrados</p>
        </div>
      </div>
    </div>
    <div class="col-md-3 mb-3">
      <div class="card text-center h-100">
        <div class="card-body">
          <h2 class="mb-0">${totalVentas}</h2>
          <p class="text-muted mb-0">Ventas registradas</p>
        </div>
      </div>
    </div>
    <div class="col-md-3 mb-3">
      <div class="card text-center h-100">
        <div class="card-body">
          <h2 class="mb-0">${resenasPendientes}</h2>
          <p class="text-muted mb-0">Reseñas por aprobar</p>
        </div>
      </div>
    </div>
  `;
}

// -------- Listado de productos --------

function pintarTablaProductos() {
  const tbody = document.getElementById("tablaProductos");
  if (!tbody) return;

  const lista = obtenerProductosAdmin();

  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay productos cargados.</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(p => `
    <tr>
      <td>${p.codigo}</td>
      <td>${p.nombre}</td>
      <td>${p.categoria}</td>
      <td>${formatearPrecio(p.precio)}</td>
      <td>${p.stock}</td>
      <td>
        <a href="producto-form.html?codigo=${p.codigo}" class="btn btn-sm btn-primary">Editar</a>
        <button class="btn btn-sm btn-outline-danger" onclick="eliminarProducto('${p.codigo}')">Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function eliminarProducto(codigo) {
  const lista = obtenerProductosAdmin().filter(p => p.codigo !== codigo);
  guardarProductosAdmin(lista);
  pintarTablaProductos();
}

// -------- Listado de usuarios --------

function pintarTablaUsuarios() {
  const tbody = document.getElementById("tablaUsuarios");
  if (!tbody) return;

  const lista = obtenerUsuarios();

  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center">Aún no hay usuarios registrados desde el formulario público.</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(u => `
    <tr>
      <td>${u.nombre}</td>
      <td>${u.correo}</td>
      <td>${u.telefono || "-"}</td>
      <td>${u.rol || "Cliente"}</td>
      <td>
        <a href="usuario-form.html?correo=${encodeURIComponent(u.correo)}" class="btn btn-sm btn-primary">Editar</a>
        <button class="btn btn-sm btn-outline-danger" onclick="eliminarUsuario('${u.correo}')">Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function eliminarUsuario(correo) {
  const lista = obtenerUsuarios().filter(u => u.correo !== correo);
  guardarUsuarios(lista);
  pintarTablaUsuarios();
}

// -------- Listado de ventas (solo lectura, no hay checkout en esta entrega) --------

function pintarTablaVentas() {
  const tbody = document.getElementById("tablaVentas");
  if (!tbody) return;

  tbody.innerHTML = ventasEjemplo.map(v => `
    <tr>
      <td>${v.id}</td>
      <td>${v.cliente}</td>
      <td>${v.fecha}</td>
      <td>${formatearPrecio(v.total)}</td>
      <td>${v.estado}</td>
    </tr>
  `).join("");
}

// -------- Listado de descuentos --------

function pintarTablaDescuentos() {
  const tbody = document.getElementById("tablaDescuentos");
  if (!tbody) return;

  const lista = obtenerDescuentos();

  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center">No hay descuentos cargados.</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(d => `
    <tr>
      <td>${d.codigo}</td>
      <td>${d.porcentaje}%</td>
      <td>${d.categoria}</td>
      <td>${d.fechaInicio} a ${d.fechaFin}</td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="eliminarDescuento('${d.codigo}')">Eliminar</button></td>
    </tr>
  `).join("");
}

function eliminarDescuento(codigo) {
  const lista = obtenerDescuentos().filter(d => d.codigo !== codigo);
  guardarDescuentos(lista);
  pintarTablaDescuentos();
}

// -------- Moderacion de reseñas --------

function pintarTablaResenasAdmin() {
  const tbody = document.getElementById("tablaResenas");
  if (!tbody) return;

  const lista = obtenerResenas();

  if (lista.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay reseñas.</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(r => `
    <tr>
      <td>${r.producto}</td>
      <td>${r.nombre}</td>
      <td>${pintarEstrellas(r.calificacion)}</td>
      <td>${r.comentario}</td>
      <td><span class="badge ${r.estado === 'aprobada' ? 'bg-success' : 'bg-warning text-dark'}">${r.estado}</span></td>
      <td>
        ${r.estado === "pendiente" ? `<button class="btn btn-sm btn-success" onclick="aprobarResena('${r.id}')">Aprobar</button>` : ""}
        <button class="btn btn-sm btn-outline-danger" onclick="eliminarResenaAdmin('${r.id}')">Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function aprobarResena(id) {
  const lista = obtenerResenas();
  const resena = lista.find(r => r.id === id);
  if (resena) resena.estado = "aprobada";
  guardarResenas(lista);
  pintarTablaResenasAdmin();
}

function eliminarResenaAdmin(id) {
  const lista = obtenerResenas().filter(r => r.id !== id);
  guardarResenas(lista);
  pintarTablaResenasAdmin();
}

document.addEventListener("DOMContentLoaded", function () {
  pintarDashboard();
  pintarTablaProductos();
  pintarTablaUsuarios();
  pintarTablaVentas();
  pintarTablaDescuentos();
  pintarTablaResenasAdmin();
});
