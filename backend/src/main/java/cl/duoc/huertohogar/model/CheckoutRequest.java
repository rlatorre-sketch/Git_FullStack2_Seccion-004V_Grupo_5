package cl.duoc.huertohogar.model;

import jakarta.validation.constraints.NotNull;

public record CheckoutRequest(@NotNull Long carritoId) {
}
