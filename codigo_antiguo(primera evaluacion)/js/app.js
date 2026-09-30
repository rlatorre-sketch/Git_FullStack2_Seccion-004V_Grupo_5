// Nuestro cerebro unificado: aca van todas las validaciones de formularios del sitio.
// Cada bloque revisa primero si el formulario existe en la pagina antes de escuchar el submit.

const DOMINIOS_PERMITIDOS = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];

function correoTieneDominioValido(correo) {
  return DOMINIOS_PERMITIDOS.some(dominio => correo.endsWith(dominio));
}

// -------- Registro de usuario --------
const formRegistro = document.getElementById("formularioRegistro");

if (formRegistro) {
  formRegistro.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreCompleto").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;
    const confirmarContrasena = document.getElementById("confirmarContrasena").value;
    const telefono = document.getElementById("telefono").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const errorElement = document.getElementById("mensajeError");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center mb-3 text-danger";

    // Validación del nombre
    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return;
    }
    if (nombre.length > 100) {
      errorElement.textContent = "Error: El nombre no puede superar los 100 caracteres.";
      return;
    }

    // Validación del correo
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (correo.length > 100) {
      errorElement.textContent = "Error: El correo no puede superar los 100 caracteres.";
      return;
    }
    if (!correoTieneDominioValido(correo)) {
      errorElement.textContent = "Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.";
      return;
    }

    // Evitar correos duplicados
    const usuarios = obtenerUsuarios();
    if (usuarios.some(u => u.correo === correo)) {
      errorElement.textContent = "Error: Ese correo ya está registrado.";
      return;
    }

    // Validación de la contraseña
    if (contrasena === "") {
      errorElement.textContent = "Error: La contraseña es obligatoria.";
      return;
    }
    if (contrasena.length < 4 || contrasena.length > 10) {
      errorElement.textContent = "Error: La contraseña debe tener entre 4 y 10 caracteres.";
      return;
    }
    if (contrasena !== confirmarContrasena) {
      errorElement.textContent = "Error: Las contraseñas no coinciden.";
      return;
    }

    // Validación del teléfono (opcional, pero si lo escriben debe ser válido)
    if (telefono !== "" && !/^[0-9]{8,9}$/.test(telefono)) {
      errorElement.textContent = "Error: El teléfono debe tener entre 8 y 9 dígitos.";
      return;
    }

    // Validación de la dirección (obligatoria, para el envío de pedidos)
    if (direccion === "") {
      errorElement.textContent = "Error: La dirección es obligatoria.";
      return;
    }

    // Guardamos el usuario nuevo
    usuarios.push({ nombre, correo, contrasena, telefono, direccion, rol: "Cliente" });
    guardarUsuarios(usuarios);

    errorElement.className = "fw-bold text-center mb-3 text-success";
    errorElement.textContent = "¡Registro exitoso! Ya puedes iniciar sesión.";
    formRegistro.reset();
  });
}

// -------- Login --------
const formLogin = document.getElementById("formularioLogin");

if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    const correo = document.getElementById("correoLogin").value.trim();
    const contrasena = document.getElementById("contrasenaLogin").value;
    const errorElement = document.getElementById("mensajeErrorLogin");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center mb-3 text-danger";

    // Validación del correo
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (!correoTieneDominioValido(correo)) {
      errorElement.textContent = "Error: Ingrese un dominio de correo permitido (@duoc.cl, @profesor.duoc.cl, @gmail.com).";
      return;
    }

    // Validación de la contraseña
    if (contrasena === "") {
      errorElement.textContent = "Error: La contraseña es obligatoria.";
      return;
    }
    if (contrasena.length < 4 || contrasena.length > 10) {
      errorElement.textContent = "Error: La contraseña debe tener entre 4 y 10 caracteres.";
      return;
    }

    // Revisamos si el usuario existe (esto es solo una simulación, no hay backend)
    const usuarios = obtenerUsuarios();
    const usuarioEncontrado = usuarios.find(u => u.correo === correo && u.contrasena === contrasena);

    if (!usuarioEncontrado) {
      errorElement.textContent = "Error: Correo o contraseña incorrectos.";
      return;
    }

    iniciarSesion(usuarioEncontrado);
    errorElement.className = "fw-bold text-center mb-3 text-success";
    errorElement.textContent = "¡Bienvenido/a de nuevo! Redirigiendo...";
    setTimeout(() => { window.location.href = "index.html"; }, 1000);
  });
}

// -------- Contacto --------
const formContacto = document.getElementById("formularioContacto");

if (formContacto) {
  formContacto.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreContacto").value.trim();
    const correo = document.getElementById("correoContacto").value.trim();
    const comentario = document.getElementById("comentarioContacto").value.trim();
    const errorElement = document.getElementById("mensajeErrorContacto");

    errorElement.textContent = "";
    errorElement.style.color = "red";

    // Validación del nombre
    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return;
    }
    if (nombre.length > 100) {
      errorElement.textContent = "Error: El nombre no puede superar los 100 caracteres.";
      return;
    }

    // Validación del correo
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (correo.length > 100) {
      errorElement.textContent = "Error: El correo no puede superar los 100 caracteres.";
      return;
    }
    if (!correoTieneDominioValido(correo)) {
      errorElement.textContent = "Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.";
      return;
    }

    // Validación del comentario
    if (comentario === "") {
      errorElement.textContent = "Error: El comentario es obligatorio.";
      return;
    }
    if (comentario.length > 500) {
      errorElement.textContent = "Error: El comentario no puede superar los 500 caracteres.";
      return;
    }

    errorElement.style.color = "green";
    errorElement.textContent = "¡Mensaje enviado con éxito! Te contactaremos pronto.";
    formContacto.reset();
  });
}

// -------- Reseñas (vista publica) --------

function pintarEstrellas(calificacion) {
  return "★".repeat(calificacion) + "☆".repeat(5 - calificacion);
}

function pintarResenas() {
  const contenedor = document.getElementById("listaResenas");
  if (!contenedor) return;

  const aprobadas = obtenerResenas().filter(r => r.estado === "aprobada");

  if (aprobadas.length === 0) {
    contenedor.innerHTML = '<p class="text-muted">Todavía no hay reseñas aprobadas.</p>';
    return;
  }

  contenedor.innerHTML = aprobadas.map(r => `
    <div class="card mb-3">
      <div class="card-body">
        <h5 class="card-title mb-1">${r.producto}</h5>
        <p class="estrellas mb-1">${pintarEstrellas(r.calificacion)}</p>
        <p class="card-text">${r.comentario}</p>
        <p class="card-text text-muted small mb-0">- ${r.nombre}</p>
      </div>
    </div>
  `).join("");
}

function llenarSelectProductosResena() {
  const select = document.getElementById("productoResena");
  if (!select) return;

  productos.forEach(p => {
    const opcion = document.createElement("option");
    opcion.value = p.nombre;
    opcion.textContent = p.nombre;
    select.appendChild(opcion);
  });
}

const formResena = document.getElementById("formularioResena");

if (formResena) {
  llenarSelectProductosResena();
  pintarResenas();

  formResena.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreResena").value.trim();
    const producto = document.getElementById("productoResena").value;
    const calificacion = document.getElementById("calificacionResena").value;
    const comentario = document.getElementById("comentarioResena").value.trim();
    const errorElement = document.getElementById("mensajeErrorResena");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center text-danger";

    if (nombre === "") {
      errorElement.textContent = "Error: Debes ingresar tu nombre.";
      return;
    }
    if (producto === "") {
      errorElement.textContent = "Error: Debes seleccionar un producto.";
      return;
    }
    if (calificacion === "") {
      errorElement.textContent = "Error: Debes seleccionar una calificación.";
      return;
    }
    if (comentario === "") {
      errorElement.textContent = "Error: El comentario es obligatorio.";
      return;
    }
    if (comentario.length > 300) {
      errorElement.textContent = "Error: El comentario no puede superar los 300 caracteres.";
      return;
    }

    agregarResena({ nombre, producto, calificacion: Number(calificacion), comentario });

    errorElement.className = "fw-bold text-center text-success";
    errorElement.textContent = "¡Gracias por tu reseña! Sera publicada luego de ser revisada por un administrador.";
    formResena.reset();
  });
}

// -------- Admin: formulario de producto (nuevo / editar) --------
const formProducto = document.getElementById("formularioProducto");

if (formProducto) {
  const parametros = new URLSearchParams(window.location.search);
  const codigoEdicion = parametros.get("codigo");

  // Si viene un codigo en la url, es edicion: se precargan los datos
  if (codigoEdicion) {
    const productoExistente = obtenerProductosAdmin().find(p => p.codigo === codigoEdicion);
    if (productoExistente) {
      document.getElementById("tituloFormularioProducto").textContent = "Editar producto";
      document.getElementById("codigoProducto").value = productoExistente.codigo;
      document.getElementById("codigoProducto").disabled = true;
      document.getElementById("nombreProducto").value = productoExistente.nombre;
      document.getElementById("categoriaProducto").value = productoExistente.categoria;
      document.getElementById("precioProducto").value = productoExistente.precio;
      document.getElementById("stockProducto").value = productoExistente.stock;
      document.getElementById("unidadProducto").value = productoExistente.unidad;
      document.getElementById("origenProducto").value = productoExistente.origen;
      document.getElementById("descripcionProducto").value = productoExistente.descripcion;
    }
  }

  formProducto.addEventListener("submit", function (e) {
    e.preventDefault();

    const codigo = document.getElementById("codigoProducto").value.trim().toUpperCase();
    const nombre = document.getElementById("nombreProducto").value.trim();
    const categoria = document.getElementById("categoriaProducto").value;
    const precio = document.getElementById("precioProducto").value;
    const stock = document.getElementById("stockProducto").value;
    const unidad = document.getElementById("unidadProducto").value.trim();
    const origen = document.getElementById("origenProducto").value.trim();
    const descripcion = document.getElementById("descripcionProducto").value.trim();
    const errorElement = document.getElementById("mensajeErrorProducto");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center text-danger";

    if (codigo === "") {
      errorElement.textContent = "Error: El código es obligatorio.";
      return;
    }
    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return;
    }
    if (categoria === "") {
      errorElement.textContent = "Error: Debes seleccionar una categoría.";
      return;
    }
    if (precio === "" || isNaN(precio) || Number(precio) <= 0) {
      errorElement.textContent = "Error: El precio debe ser un número mayor a 0.";
      return;
    }
    if (stock === "" || isNaN(stock) || Number(stock) < 0) {
      errorElement.textContent = "Error: El stock debe ser un número igual o mayor a 0.";
      return;
    }
    if (unidad === "") {
      errorElement.textContent = "Error: Debes indicar la unidad de venta.";
      return;
    }

    const listaProductos = obtenerProductosAdmin();

    if (codigoEdicion) {
      // actualizamos el producto existente
      const indice = listaProductos.findIndex(p => p.codigo === codigoEdicion);
      listaProductos[indice] = { ...listaProductos[indice], nombre, categoria, precio: Number(precio), stock: Number(stock), unidad, origen, descripcion };
      guardarProductosAdmin(listaProductos);
    } else {
      // producto nuevo: el codigo no puede repetirse
      if (listaProductos.some(p => p.codigo === codigo)) {
        errorElement.textContent = "Error: Ya existe un producto con ese código.";
        return;
      }
      listaProductos.push({ codigo, nombre, categoria, precio: Number(precio), stock: Number(stock), unidad, origen, descripcion, sostenible: "", receta: "" });
      guardarProductosAdmin(listaProductos);
    }

    errorElement.className = "fw-bold text-center text-success";
    errorElement.textContent = "¡Producto guardado con éxito! Redirigiendo...";
    setTimeout(() => { window.location.href = "productos.html"; }, 1000);
  });
}

// -------- Admin: formulario de usuario (nuevo / editar) --------
const formUsuarioAdmin = document.getElementById("formularioUsuarioAdmin");

if (formUsuarioAdmin) {
  const parametrosUsuario = new URLSearchParams(window.location.search);
  const correoEdicion = parametrosUsuario.get("correo");

  if (correoEdicion) {
    const usuarioExistente = obtenerUsuarios().find(u => u.correo === correoEdicion);
    if (usuarioExistente) {
      document.getElementById("tituloFormularioUsuario").textContent = "Editar usuario";
      document.getElementById("nombreUsuarioAdmin").value = usuarioExistente.nombre;
      document.getElementById("correoUsuarioAdmin").value = usuarioExistente.correo;
      document.getElementById("correoUsuarioAdmin").disabled = true;
      document.getElementById("telefonoUsuarioAdmin").value = usuarioExistente.telefono || "";
      document.getElementById("rolUsuarioAdmin").value = usuarioExistente.rol || "Cliente";
    }
  }

  formUsuarioAdmin.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreUsuarioAdmin").value.trim();
    const correo = document.getElementById("correoUsuarioAdmin").value.trim();
    const telefono = document.getElementById("telefonoUsuarioAdmin").value.trim();
    const contrasena = document.getElementById("contrasenaUsuarioAdmin").value;
    const rol = document.getElementById("rolUsuarioAdmin").value;
    const errorElement = document.getElementById("mensajeErrorUsuarioAdmin");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center text-danger";

    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return;
    }
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (!correoTieneDominioValido(correo)) {
      errorElement.textContent = "Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.";
      return;
    }
    if (telefono !== "" && !/^[0-9]{8,9}$/.test(telefono)) {
      errorElement.textContent = "Error: El teléfono debe tener entre 8 y 9 dígitos.";
      return;
    }

    const listaUsuarios = obtenerUsuarios();

    if (correoEdicion) {
      const indice = listaUsuarios.findIndex(u => u.correo === correoEdicion);
      // si dejan la contraseña en blanco al editar, se conserva la anterior
      const contrasenaFinal = contrasena !== "" ? contrasena : listaUsuarios[indice].contrasena;
      if (contrasenaFinal.length < 4 || contrasenaFinal.length > 10) {
        errorElement.textContent = "Error: La contraseña debe tener entre 4 y 10 caracteres.";
        return;
      }
      listaUsuarios[indice] = { ...listaUsuarios[indice], nombre, telefono, rol, contrasena: contrasenaFinal };
      guardarUsuarios(listaUsuarios);
    } else {
      if (contrasena === "" || contrasena.length < 4 || contrasena.length > 10) {
        errorElement.textContent = "Error: La contraseña debe tener entre 4 y 10 caracteres.";
        return;
      }
      if (listaUsuarios.some(u => u.correo === correo)) {
        errorElement.textContent = "Error: Ya existe un usuario con ese correo.";
        return;
      }
      listaUsuarios.push({ nombre, correo, telefono, contrasena, direccion: "", rol });
      guardarUsuarios(listaUsuarios);
    }

    errorElement.className = "fw-bold text-center text-success";
    errorElement.textContent = "¡Usuario guardado con éxito! Redirigiendo...";
    setTimeout(() => { window.location.href = "usuarios.html"; }, 1000);
  });
}

// -------- Admin: formulario de descuentos --------
const formDescuento = document.getElementById("formularioDescuento");

if (formDescuento) {
  formDescuento.addEventListener("submit", function (e) {
    e.preventDefault();

    const codigo = document.getElementById("codigoDescuento").value.trim().toUpperCase();
    const porcentaje = document.getElementById("porcentajeDescuento").value;
    const categoria = document.getElementById("categoriaDescuento").value;
    const fechaInicio = document.getElementById("fechaInicioDescuento").value;
    const fechaFin = document.getElementById("fechaFinDescuento").value;
    const errorElement = document.getElementById("mensajeErrorDescuento");

    errorElement.textContent = "";
    errorElement.className = "fw-bold text-center text-danger";

    if (codigo === "") {
      errorElement.textContent = "Error: El código del descuento es obligatorio.";
      return;
    }

    const listaDescuentos = obtenerDescuentos();
    if (listaDescuentos.some(d => d.codigo === codigo)) {
      errorElement.textContent = "Error: Ya existe un descuento con ese código.";
      return;
    }

    if (porcentaje === "" || isNaN(porcentaje) || Number(porcentaje) < 1 || Number(porcentaje) > 99) {
      errorElement.textContent = "Error: El porcentaje debe ser un número entre 1 y 99.";
      return;
    }
    if (categoria === "") {
      errorElement.textContent = "Error: Debes seleccionar una categoría.";
      return;
    }
    if (fechaInicio === "" || fechaFin === "") {
      errorElement.textContent = "Error: Debes indicar la fecha de inicio y de término.";
      return;
    }
    if (fechaFin < fechaInicio) {
      errorElement.textContent = "Error: La fecha de término no puede ser antes que la de inicio.";
      return;
    }

    listaDescuentos.push({ codigo, porcentaje: Number(porcentaje), categoria, fechaInicio, fechaFin });
    guardarDescuentos(listaDescuentos);
    pintarTablaDescuentos();

    errorElement.className = "fw-bold text-center text-success";
    errorElement.textContent = "¡Descuento agregado con éxito!";
    formDescuento.reset();
  });
}
