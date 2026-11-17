package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CategoriaModel(
        Long id,
        @NotBlank @Size(max = 60) String nombre,
        @Size(max = 300) String descripcion) {
}
