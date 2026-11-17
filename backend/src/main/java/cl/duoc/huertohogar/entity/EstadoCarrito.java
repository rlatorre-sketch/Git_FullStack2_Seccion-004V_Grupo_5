package cl.duoc.huertohogar.entity;

import cl.duoc.huertohogar.exception.BadRequestException;

public enum EstadoCarrito {
    ABIERTO, CERRADO;

    public static EstadoCarrito parse(String valor) {
        try {
            return EstadoCarrito.valueOf(valor.trim().toUpperCase());
        } catch (RuntimeException ex) {
            throw new BadRequestException("Estado de carrito inválido. Usa ABIERTO o CERRADO");
        }
    }
}
