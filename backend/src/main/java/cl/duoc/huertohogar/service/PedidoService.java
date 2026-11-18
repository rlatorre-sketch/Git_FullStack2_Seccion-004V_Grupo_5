package cl.duoc.huertohogar.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import cl.duoc.huertohogar.entity.Carrito;
import cl.duoc.huertohogar.entity.DetallePedido;
import cl.duoc.huertohogar.entity.EstadoCarrito;
import cl.duoc.huertohogar.entity.EstadoPedido;
import cl.duoc.huertohogar.entity.ItemCarrito;
import cl.duoc.huertohogar.entity.Pedido;
import cl.duoc.huertohogar.entity.Producto;
import cl.duoc.huertohogar.exception.BadRequestException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.DetallePedidoModel;
import cl.duoc.huertohogar.model.PedidoModel;
import cl.duoc.huertohogar.repository.CarritoRepository;
import cl.duoc.huertohogar.repository.PedidoRepository;
import cl.duoc.huertohogar.repository.ProductoRepository;
import cl.duoc.huertohogar.security.CurrentUser;

@Service
public class PedidoService {

    private final PedidoRepository pedidos;
    private final CarritoRepository carritos;
    private final ProductoRepository productos;
    private final CarritoService carritoService;

    public PedidoService(PedidoRepository pedidos, CarritoRepository carritos, ProductoRepository productos,
            CarritoService carritoService) {
        this.pedidos = pedidos;
        this.carritos = carritos;
        this.productos = productos;
        this.carritoService = carritoService;
    }

    /** El administrador ve todos los pedidos; un cliente solo los suyos. */
    @Transactional(readOnly = true)
    public List<PedidoModel> listar(CurrentUser actual) {
        List<Pedido> lista = actual.admin()
                ? pedidos.findAllByOrderByFechaDesc()
                : pedidos.findByUsuarioIdOrderByFechaDesc(actual.id());
        return lista.stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public PedidoModel obtener(Long id, CurrentUser actual) {
        Pedido pedido = buscar(id);
        if (!actual.admin() && !pedido.getUsuario().getId().equals(actual.id())) {
            throw new AccessDeniedException("El pedido pertenece a otro usuario");
        }
        return toModel(pedido);
    }

    /** Convierte el carrito en pedido: descuenta stock, calcula el total y cierra el carrito. */
    @Transactional
    public PedidoModel checkout(Long carritoId, CurrentUser actual) {
        Carrito carrito = carritoService.obtenerEntidad(carritoId, actual);
        if (carrito.getEstado() != EstadoCarrito.ABIERTO) {
            throw new BadRequestException("El carrito ya fue cerrado");
        }
        if (carrito.getItems().isEmpty()) {
            throw new BadRequestException("El carrito está vacío");
        }

        List<DetallePedido> detalles = new ArrayList<>();
        int total = 0;
        for (ItemCarrito item : carrito.getItems()) {
            Producto producto = item.getProducto();
            if (item.getCantidad() > producto.getStock()) {
                throw new BadRequestException("Stock insuficiente de " + producto.getNombre()
                        + " (disponible: " + producto.getStock() + ")");
            }
            producto.setStock(producto.getStock() - item.getCantidad());
            productos.save(producto);
            detalles.add(new DetallePedido(producto.getId(), producto.getNombre(),
                    producto.getPrecio(), item.getCantidad()));
            total += producto.getPrecio() * item.getCantidad();
        }

        Pedido pedido = new Pedido();
        pedido.setUsuario(carrito.getUsuario());
        pedido.setTotal(total);
        pedido.setEstado(EstadoPedido.PENDIENTE);
        pedido.setDetalles(detalles);

        carrito.setEstado(EstadoCarrito.CERRADO);
        carritos.save(carrito);
        return toModel(pedidos.save(pedido));
    }

    /** Solo el administrador cambia el estado (el controlador lo exige con @PreAuthorize). */
    // -- *NUEVOO!!!! Si el pedido pasa a CANCELADO, devuelve el stock de los productos a la bodega.
    @Transactional
    public PedidoModel actualizarEstado(Long id, PedidoModel model) {
        Pedido pedido = buscar(id);
        if (model.estado() == null || model.estado().isBlank()) {
            throw new BadRequestException("Debes indicar el estado del pedido");
        }
        
        EstadoPedido nuevoEstado = EstadoPedido.parse(model.estado());
        EstadoPedido estadoActual = pedido.getEstado();

        // Regla de negocio: Si el pedido pasa a CANCELADO y antes no lo estaba, devolvemos el stock
        if (nuevoEstado == EstadoPedido.CANCELADO && estadoActual != EstadoPedido.CANCELADO) {
            for (DetallePedido detalle : pedido.getDetalles()) {
                Producto producto = productos.findById(detalle.getProductoId()).orElse(null);
                if (producto != null) {
                    producto.setStock(producto.getStock() + detalle.getCantidad());
                    productos.save(producto);
                }
            }
        }

        pedido.setEstado(nuevoEstado);
        return toModel(pedidos.save(pedido));
    }

    @Transactional
    public void eliminar(Long id) {
        pedidos.delete(buscar(id));
    }

    private Pedido buscar(Long id) {
        return pedidos.findById(id).orElseThrow(() -> new NotFoundException("Pedido no encontrado"));
    }

    private PedidoModel toModel(Pedido pedido) {
        List<DetallePedidoModel> detalles = pedido.getDetalles().stream()
                .map(d -> new DetallePedidoModel(d.getProductoId(), d.getNombreProducto(),
                        d.getPrecioUnitario(), d.getCantidad(), d.getPrecioUnitario() * d.getCantidad()))
                .toList();
        return new PedidoModel(pedido.getId(), pedido.getUsuario().getId(), pedido.getUsuario().getEmail(),
                pedido.getFecha(), pedido.getTotal(), pedido.getEstado().name(), detalles);
    }
}
