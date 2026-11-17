package cl.duoc.huertohogar.repository;

import cl.duoc.huertohogar.entity.Carrito;
import cl.duoc.huertohogar.entity.EstadoCarrito;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CarritoRepository extends JpaRepository<Carrito, Long> {

    List<Carrito> findByUsuarioId(Long usuarioId);

    Optional<Carrito> findFirstByUsuarioIdAndEstado(Long usuarioId, EstadoCarrito estado);
}
