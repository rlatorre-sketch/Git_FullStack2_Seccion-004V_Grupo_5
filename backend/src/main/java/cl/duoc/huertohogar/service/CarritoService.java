package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Carrito;
import cl.duoc.huertohogar.entity.EstadoCarrito;
import cl.duoc.huertohogar.entity.ItemCarrito;
import cl.duoc.huertohogar.entity.Usuario;
import cl.duoc.huertohogar.exception.BadRequestException;
import cl.duoc.huertohogar.exception.ConflictException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.CarritoModel;
import cl.duoc.huertohogar.model.ItemCarritoModel;
import cl.duoc.huertohogar.repository.CarritoRepository;
import cl.duoc.huertohogar.repository.UsuarioRepository;
import cl.duoc.huertohogar.security.CurrentUser;
import java.util.List;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CarritoService {

    private final CarritoRepository carritos;
    private final UsuarioRepository usuarios;

    public CarritoService(CarritoRepository carritos, UsuarioRepository usuarios) {
        this.carritos = carritos;
        this.usuarios = usuarios;
    }

    /** El administrador ve todos los carritos; un cliente solo los suyos. */
    @Transactional(readOnly = true)
    public List<CarritoModel> listar(CurrentUser actual) {
        List<Carrito> lista = actual.admin() ? carritos.findAll() : carritos.findByUsuarioId(actual.id());
        return lista.stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public CarritoModel obtener(Long id, CurrentUser actual) {
        return toModel(obtenerEntidad(id, actual));
    }

    /** Devuelve el carrito abierto del usuario; si no tiene, lo crea. */
    @Transactional
    public CarritoModel miCarrito(CurrentUser actual) {
        Carrito carrito = carritos.findFirstByUsuarioIdAndEstado(actual.id(), EstadoCarrito.ABIERTO)
                .orElseGet(() -> nuevoCarrito(actual));
        return toModel(carrito);
    }

    @Transactional
    public CarritoModel crear(CurrentUser actual) {
        if (carritos.findFirstByUsuarioIdAndEstado(actual.id(), EstadoCarrito.ABIERTO).isPresent()) {
            throw new ConflictException("Ya tienes un carrito abierto");
        }
        return toModel(nuevoCarrito(actual));
    }

    @Transactional
    public CarritoModel actualizar(Long id, CarritoModel model, CurrentUser actual) {
        Carrito carrito = obtenerEntidad(id, actual);
        if (model.estado() == null || model.estado().isBlank()) {
            throw new BadRequestException("Debes indicar el estado del carrito");
        }
        carrito.setEstado(EstadoCarrito.parse(model.estado()));
        return toModel(carritos.save(carrito));
    }

    @Transactional
    public void eliminar(Long id, CurrentUser actual) {
        carritos.delete(obtenerEntidad(id, actual));
    }

    /** Busca el carrito y comprueba que sea del usuario (o que el usuario sea admin). */
    @Transactional(readOnly = true)
    public Carrito obtenerEntidad(Long id, CurrentUser actual) {
        Carrito carrito = carritos.findById(id)
                .orElseThrow(() -> new NotFoundException("Carrito no encontrado"));
        if (!actual.admin() && !carrito.getUsuario().getId().equals(actual.id())) {
            throw new AccessDeniedException("El carrito pertenece a otro usuario");
        }
        return carrito;
    }

    private Carrito nuevoCarrito(CurrentUser actual) {
        Usuario usuario = usuarios.findById(actual.id())
                .orElseThrow(() -> new NotFoundException("Usuario no encontrado"));
        Carrito carrito = new Carrito();
        carrito.setUsuario(usuario);
        return carritos.save(carrito);
    }

    public CarritoModel toModel(Carrito carrito) {
        List<ItemCarritoModel> items = carrito.getItems().stream().map(this::toItemModel).toList();
        int total = items.stream().mapToInt(ItemCarritoModel::subtotal).sum();
        return new CarritoModel(carrito.getId(), carrito.getUsuario().getId(), carrito.getEstado().name(),
                carrito.getFechaCreacion(), items, total);
    }

    public ItemCarritoModel toItemModel(ItemCarrito item) {
        int precio = item.getProducto().getPrecio();
        return new ItemCarritoModel(item.getId(), item.getProducto().getId(), item.getCantidad(),
                item.getProducto().getNombre(), precio, precio * item.getCantidad());
    }
}
