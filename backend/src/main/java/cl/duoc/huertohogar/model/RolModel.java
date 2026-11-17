package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RolModel(
        Long id,
        @NotBlank @Size(max = 30) String nombre,
        @Size(max = 200) String descripcion) {
}
