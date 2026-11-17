package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record ItemCarritoModel(
        Long id,
        @NotNull Long productoId,
        @NotNull @Min(1) Integer cantidad,
        String nombreProducto,
        Integer precioUnitario,
        Integer subtotal) {
}
