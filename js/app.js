// atrapar el formulario
const formRegistro = document.getElementById("formularioRegistro");

// Nos aseguramos de que el código solo corra si el formulario existe
if (formRegistro) {
  // Aca le pedi a la ia que me explicara y dijo que es escuchar el evento. Sigo sin entender, pero dijo que iba.
  formRegistro.addEventListener("submit", function(e) {

    // Evitamos que la página se recargue automáticamente[Sugerencia del profe de codigo corto y visible]
    e.preventDefault();

    // Obtenemos los valores de los campos y les quitamos los bordes con trim [Sugerencia del profe de codigo corto y visible]
    const nombre = document.getElementById("nombreCompleto").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();
    const errorElement = document.getElementById("mensajeError");

    // Limpiamos el mensaje de error cada vez que se intenta enviar
    errorElement.textContent = "";
    errorElement.style.color = "red";

    //  Validación del Nombre
    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return; // Detiene la ejecución si hay error[Sugerencia del profe de codigo corto y visible]
    }

    //  Validación del Correo
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (correo.length > 100) {
      errorElement.textContent = "Error: El correo no puede superar los 100 caracteres.";
      return;
    }

    // Verificacion del correo. Por los dominios que pedia.
    if (!correo.endsWith("@duoc.cl") && !correo.endsWith("@profesor.duoc.cl") && !correo.endsWith("@gmail.com")) {
      errorElement.textContent = "Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.";
      return;
    }

    // Validación de la Contraseñ
    if (contrasena === "") {
      errorElement.textContent = "Error: La contraseña es obligatoria.";
      return;
    }
    if (contrasena.length < 4 || contrasena.length > 10) {
      errorElement.textContent = "Error: La contraseña debe tener entre 4 y 10 caracteres.";
      return;
    }

    // Si el código llega hasta aquí, significa que pasó todas las pruebas
    errorElement.style.color = "green";
    errorElement.textContent = "¡Registro exitoso! Bienvenido a HuertoHogar.";
  });
}
// --- validacion del contacto
const formContacto = document.getElementById("formularioContacto");

if (formContacto) {
  formContacto.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreContacto").value.trim();
    const correo = document.getElementById("correoContacto").value.trim();
    const comentario = document.getElementById("comentarioContacto").value.trim();
    const errorElement = document.getElementById("mensajeErrorContacto");

    errorElement.textContent = "";
    errorElement.style.color = "red";

    // Validación del Nombre
    if (nombre === "") {
      errorElement.textContent = "Error: El nombre es obligatorio.";
      return;
    }
    if (nombre.length > 100) {
      errorElement.textContent = "Error: El nombre no puede superar los 100 caracteres.";
      return;
    }

    // Validación del Correo
    if (correo === "") {
      errorElement.textContent = "Error: El correo es obligatorio.";
      return;
    }
    if (correo.length > 100) {
      errorElement.textContent = "Error: El correo no puede superar los 100 caracteres.";
      return;
    }
    if (!correo.endsWith("@duoc.cl") && !correo.endsWith("@profesor.duoc.cl") && !correo.endsWith("@gmail.com")) {
      errorElement.textContent = "Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.";
      return;
    }

    //Validación del Comentario
    if (comentario === "") {
      errorElement.textContent = "Error: El comentario es obligatorio.";
      return;
    }
    if (comentario.length > 500) {
      errorElement.textContent = "Error: El comentario no puede superar los 500 caracteres.";
      return;
    }

    // funcionó!
    errorElement.style.color = "green";
    errorElement.textContent = "¡Mensaje enviado con éxito! Te contactaremos pronto.";
  });
}
