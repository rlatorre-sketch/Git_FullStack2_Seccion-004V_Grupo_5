package cl.duoc.huertohogar.model;

import java.time.LocalDateTime;
import java.util.List;

/** El administrador solo puede cambiar "estado" (PENDIENTE, ENVIADO, ENTREGADO, CANCELADO). */
public record PedidoModel(
        Long id,
        Long usuarioId,
        String usuarioEmail,
        LocalDateTime fecha,
        Integer total,
        String estado,
        List<DetallePedidoModel> detalles) {
}
