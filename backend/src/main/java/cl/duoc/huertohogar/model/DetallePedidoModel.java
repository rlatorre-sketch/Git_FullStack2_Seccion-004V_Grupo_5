package cl.duoc.huertohogar.model;

public record DetallePedidoModel(
        Long productoId,
        String nombreProducto,
        Integer precioUnitario,
        Integer cantidad,
        Integer subtotal) {
}
