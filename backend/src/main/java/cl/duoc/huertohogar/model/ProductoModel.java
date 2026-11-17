package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Para elegir la categoría se envía categoriaId o el nombre en "categoria"
 * (el frontend actual usa el nombre como texto). Si el nombre no existe, se crea.
 */
public record ProductoModel(
        Long id,
        @NotBlank @Size(max = 120) String nombre,
        @NotNull @Min(0) Integer precio,
        @NotNull @Min(0) Integer stock,
        @Size(max = 1000) String descripcion,
        @Size(max = 1000) String imagen,
        Long categoriaId,
        @Size(max = 60) String categoria) {
}
