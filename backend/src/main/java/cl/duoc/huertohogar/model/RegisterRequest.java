package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Mismas reglas que RegistroView: nombre de 3+ letras, correo @duocuc.cl y clave de 6+ caracteres. */
public record RegisterRequest(
        @NotBlank @Size(min = 3, max = 100) String nombre,
        @NotBlank @Pattern(regexp = "^[A-Za-z0-9._%+-]+@duocuc\\.cl$",
                message = "El correo debe ser institucional (@duocuc.cl)") String email,
        @NotBlank @Size(min = 6, max = 72, message = "La contraseña debe tener entre 6 y 72 caracteres")
        String password) {
}
