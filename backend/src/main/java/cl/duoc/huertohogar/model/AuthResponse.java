package cl.duoc.huertohogar.model;

public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresIn,
        UsuarioModel usuario) {
}
