package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Carrito;
import cl.duoc.huertohogar.entity.EstadoCarrito;
import cl.duoc.huertohogar.entity.ItemCarrito;
import cl.duoc.huertohogar.entity.Producto;
import cl.duoc.huertohogar.exception.BadRequestException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.ItemCarritoModel;
import cl.duoc.huertohogar.repository.ItemCarritoRepository;
import cl.duoc.huertohogar.repository.ProductoRepository;
import cl.duoc.huertohogar.security.CurrentUser;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ItemCarritoService {

    private final CarritoService carritoService;
    private final ItemCarritoRepository items;
    private final ProductoRepository productos;

    public ItemCarritoService(CarritoService carritoService, ItemCarritoRepository items,
            ProductoRepository productos) {
        this.carritoService = carritoService;
        this.items = items;
        this.productos = productos;
    }

    @Transactional(readOnly = true)
    public List<ItemCarritoModel> listar(Long carritoId, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        return carrito.getItems().stream().map(carritoService::toItemModel).toList();
    }

    @Transactional(readOnly = true)
    public ItemCarritoModel obtener(Long carritoId, Long itemId, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        return carritoService.toItemModel(buscarItem(carrito, itemId));
    }

    /** Agrega un producto; si ya estaba en el carrito suma la cantidad. */
    @Transactional
    public ItemCarritoModel agregar(Long carritoId, ItemCarritoModel model, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        exigirAbierto(carrito);
        Producto producto = productos.findById(model.productoId())
                .orElseThrow(() -> new NotFoundException("Producto no encontrado"));

        ItemCarrito existente = carrito.getItems().stream()
                .filter(i -> i.getProducto().getId().equals(producto.getId()))
                .findFirst().orElse(null);

        if (existente != null) {
            int nueva = existente.getCantidad() + model.cantidad();
            validarStock(producto, nueva);
            existente.setCantidad(nueva);
            return carritoService.toItemModel(existente);
        }

        validarStock(producto, model.cantidad());
        ItemCarrito item = new ItemCarrito();
        item.setCarrito(carrito);
        item.setProducto(producto);
        item.setCantidad(model.cantidad());
        item = items.save(item);
        carrito.getItems().add(item);
        return carritoService.toItemModel(item);
    }

    @Transactional
    public ItemCarritoModel actualizar(Long carritoId, Long itemId, ItemCarritoModel model, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        exigirAbierto(carrito);
        ItemCarrito item = buscarItem(carrito, itemId);
        if (model.cantidad() == null || model.cantidad() < 1) {
            throw new BadRequestException("La cantidad debe ser al menos 1");
        }
        validarStock(item.getProducto(), model.cantidad());
        item.setCantidad(model.cantidad());
        return carritoService.toItemModel(item);
    }

    @Transactional
    public void eliminar(Long carritoId, Long itemId, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        exigirAbierto(carrito);
        ItemCarrito item = buscarItem(carrito, itemId);
        carrito.getItems().remove(item); // orphanRemoval borra la fila
    }

    private ItemCarrito buscarItem(Carrito carrito, Long itemId) {
        return carrito.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("Item no encontrado en el carrito"));
    }

    private void exigirAbierto(Carrito carrito) {
        if (carrito.getEstado() != EstadoCarrito.ABIERTO) {
            throw new BadRequestException("El carrito está cerrado y no se puede modificar");
        }
    }

    private void validarStock(Producto producto, int cantidad) {
        if (cantidad > producto.getStock()) {
            throw new BadRequestException(
                    "Stock insuficiente de " + producto.getNombre() + " (disponible: " + producto.getStock() + ")");
        }
    }
}
