package cl.duoc.huertohogar.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * La contraseña solo se recibe (crear/actualizar). En las respuestas va en null
 * y NON_NULL hace que ni siquiera aparezca en el JSON.
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public record UsuarioModel(
        Long id,
        @NotBlank @Size(min = 3, max = 100) String nombre,
        @NotBlank @Email @Size(max = 150) String email,
        String password,
        Boolean activo,
        @NotNull Long rolId,
        String rolNombre) {
}
