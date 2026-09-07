document.getElementById("formularioRegistro").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("correo").value.trim();
    const run = document.getElementById("run").value.trim();
    const contrasena = document.getElementById("contrase").value;
    const confirmarContra = document.getElementById("confirmarContrase").value;
    const fono = document.getElementById("telefono").value.trim();
    const region = document.getElementById("regionSelect").value;
    const comuna = document.getElementById("comunaSelect").value;
    const direccion = document.getElementById("direccion").value.trim();
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;
    const error = document.getElementById("mensajeError");

    error.textContent = "";
    error.style.color = "red";

    const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    // 1. Validación Nombre
    if (nombre === "") {
        error.textContent = "Por favor, complete el campo de nombre.";
        return;
    }
    if (!regexSoloLetras.test(nombre)) {
        error.textContent = "El nombre solo puede contener letras y espacios.";
        return;
    }
    if (nombre.length > 50) {
        error.textContent = "El nombre no puede exceder los 50 caracteres.";
        return;
    }

    // 2. Validación Apellidos
    if (apellido === "") {
        error.textContent = "Por favor, complete el campo de apellido.";
        return;
    }
    if (!regexSoloLetras.test(apellido)) {
        error.textContent = "Apellidos solo pueden contener letras y espacios.";
        return;
    }
    if (apellido.length > 100) {
        error.textContent = "El apellido no puede exceder los 100 caracteres.";
        return;
    }

    // 3. Validación Correo
    if (email === "") {
        error.textContent = "Por favor, complete el campo de correo electrónico.";
        return;
    }
    if (email.length > 100) {
        error.textContent = "El correo no puede exceder los 100 caracteres.";
        return;
    }
    if (!email.endsWith("@duoc.cl") && !email.endsWith("@profesor.duoc.cl") && !email.endsWith("@gmail.com")) {
        error.textContent = "Debe ser un correo válido de Duoc UC (@duoc.cl, @profesor.duoc.cl) o Gmail.";
        return;
    }

    // 4. Validación RUN (Sin puntos ni guion)
    const regexRun = /^[0-9]{6,8}[0-9kK]$/;
    if (run === "" || !regexRun.test(run) || run.length < 7 || run.length > 9) {
        error.textContent = "Por favor, ingrese un RUN válido de 7 a 9 caracteres sin puntos ni guion (ej: 19011022K).";
        return;
    }

    // 5. Validación Contraseña
    if (contrasena === "" || contrasena.length < 4 || contrasena.length > 10) {
        error.textContent = "La contraseña debe tener entre 4 y 10 caracteres.";
        return;
    }
    if (confirmarContra === "") {
        error.textContent = "Por favor, confirme su contraseña.";
        return;
    }
    if (contrasena !== confirmarContra) {
        error.textContent = "Las contraseñas no coinciden.";
        return;
    }

    // 6. Teléfono (Opcional)
    if (fono !== "" && (isNaN(fono) || fono.length < 8 || fono.length > 9)) {
        error.textContent = "Por favor, ingrese un número de teléfono válido (8 a 9 dígitos).";
        return;
    }

    // 7. Fecha de Nacimiento (Opcional: evalúa edad solo si el usuario ingresó fecha)
    if (fechaNacimiento !== "") {
        const fechaNac = new Date(fechaNacimiento);
        const hoy = new Date();
        let edad = hoy.getFullYear() - fechaNac.getFullYear();
        const diffMeses = hoy.getMonth() - fechaNac.getMonth();
        
        if (diffMeses < 0 || (diffMeses === 0 && hoy.getDate() < fechaNac.getDate())) {
            edad--;
        }
        if (edad < 18) {
            error.textContent = "Debes ser mayor de 18 años para registrarte.";
            return;
        }
    }

    // 8. Región y Comuna
    if (region === "") {
        error.textContent = "Por favor, seleccione una región.";
        return;
    }
    if (comuna === "") {
        error.textContent = "Por favor, seleccione una comuna.";
        return;
    }

    // 9. Dirección
    if (direccion === "") {
        error.textContent = "Por favor, complete el campo de dirección.";
        return;
    }
    if (direccion.length > 300) {
        error.textContent = "La dirección no puede exceder los 300 caracteres.";
        return;
    }

    // Guardado de Datos en LocalStorage (Conexión directa con Login)
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    
    // Evitar correos duplicados
    const correoExistente = usuarios.some(user => user.email === email);
    if (correoExistente) {
        error.textContent = "El correo ya se encuentra registrado.";
        return;
    }

    // Crear objeto del nuevo usuario
    const nuevoUsuario = {
        nombre,
        apellido,
        email,
        run,
        contrasena,
        fono,
        fechaNacimiento,
        region,
        comuna,
        direccion,
        rol: "Cliente"
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Mensaje de éxito y redirección
    error.style.color = "#2E8B57";
    error.textContent = "¡Registro exitoso! Redireccionando al inicio de sesión...";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
});