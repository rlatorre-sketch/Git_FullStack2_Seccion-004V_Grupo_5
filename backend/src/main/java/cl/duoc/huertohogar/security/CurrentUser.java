package cl.duoc.huertohogar.security;

import java.util.List;
import org.springframework.security.oauth2.jwt.Jwt;

/** Datos del usuario autenticado, leídos desde el JWT (claims "uid" y "roles"). */
public record CurrentUser(Long id, boolean admin) {

    public static CurrentUser from(Jwt jwt) {
        Number uid = jwt.getClaim("uid");
        List<String> roles = jwt.getClaimAsStringList("roles");
        return new CurrentUser(uid.longValue(), roles != null && roles.contains("ADMIN"));
    }
}
