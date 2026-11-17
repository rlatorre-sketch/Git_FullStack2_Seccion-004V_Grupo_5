package cl.duoc.huertohogar.entity;

import jakarta.persistence.Embeddable;

/** Copia de lo comprado: el pedido conserva nombre y precio aunque el producto cambie después. */
@Embeddable
public class DetallePedido {

    private Long productoId;
    private String nombreProducto;
    private Integer precioUnitario;
    private Integer cantidad;

    public DetallePedido() {
    }

    public DetallePedido(Long productoId, String nombreProducto, Integer precioUnitario, Integer cantidad) {
        this.productoId = productoId;
        this.nombreProducto = nombreProducto;
        this.precioUnitario = precioUnitario;
        this.cantidad = cantidad;
    }

    public Long getProductoId() { return productoId; }
    public void setProductoId(Long productoId) { this.productoId = productoId; }
    public String getNombreProducto() { return nombreProducto; }
    public void setNombreProducto(String nombreProducto) { this.nombreProducto = nombreProducto; }
    public Integer getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(Integer precioUnitario) { this.precioUnitario = precioUnitario; }
    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
}
