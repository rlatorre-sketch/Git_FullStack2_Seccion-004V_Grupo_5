package cl.duoc.huertohogar.model;

import java.time.LocalDateTime;
import java.util.List;

/** Al crear/actualizar solo importa "estado" (ABIERTO o CERRADO); lo demás es de lectura. */
public record CarritoModel(
        Long id,
        Long usuarioId,
        String estado,
        LocalDateTime fechaCreacion,
        List<ItemCarritoModel> items,
        Integer total) {
}
