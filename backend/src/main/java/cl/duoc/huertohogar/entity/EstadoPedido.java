package cl.duoc.huertohogar.entity;

import cl.duoc.huertohogar.exception.BadRequestException;

public enum EstadoPedido {
    PENDIENTE, ENVIADO, ENTREGADO, CANCELADO;

    public static EstadoPedido parse(String valor) {
        try {
            return EstadoPedido.valueOf(valor.trim().toUpperCase());
        } catch (RuntimeException ex) {
            throw new BadRequestException(
                    "Estado de pedido inválido. Usa PENDIENTE, ENVIADO, ENTREGADO o CANCELADO");
        }
    }
}
