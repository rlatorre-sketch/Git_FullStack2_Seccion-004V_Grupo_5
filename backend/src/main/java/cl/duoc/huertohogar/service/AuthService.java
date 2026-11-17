package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Usuario;
import cl.duoc.huertohogar.model.AuthResponse;
import cl.duoc.huertohogar.model.LoginRequest;
import cl.duoc.huertohogar.model.RegisterRequest;
import cl.duoc.huertohogar.model.UsuarioModel;
import cl.duoc.huertohogar.repository.UsuarioRepository;
import java.time.Instant;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    public static final String ISSUER = "huertohogar-api";

    private final UsuarioRepository usuarios;
    private final UsuarioService usuarioService;
    private final PasswordEncoder encoder;
    private final JwtEncoder jwtEncoder;
    private final long expiresIn;

    public AuthService(UsuarioRepository usuarios, UsuarioService usuarioService, PasswordEncoder encoder,
            JwtEncoder jwtEncoder, @Value("${jwt.expires-in-seconds:900}") long expiresIn) {
        this.usuarios = usuarios;
        this.usuarioService = usuarioService;
        this.encoder = encoder;
        this.jwtEncoder = jwtEncoder;
        this.expiresIn = expiresIn;
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        Usuario usuario = usuarios.findByEmailIgnoreCase(request.email().trim())
                .filter(Usuario::isActivo)
                .filter(u -> encoder.matches(request.password(), u.getPassword()))
                .orElseThrow(() -> new BadCredentialsException("Credenciales incorrectas"));
        return respuesta(usuario);
    }

    /** Registro público (rol CLIENTE) que deja al usuario con sesión iniciada. */
    @Transactional
    public AuthResponse registrar(RegisterRequest request) {
        UsuarioModel creado = usuarioService.registrarCliente(request);
        Usuario usuario = usuarios.findById(creado.id()).orElseThrow();
        return respuesta(usuario);
    }

    private AuthResponse respuesta(Usuario usuario) {
        Instant ahora = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(ISSUER)
                .subject(usuario.getEmail())
                .issuedAt(ahora)
                .expiresAt(ahora.plusSeconds(expiresIn))
                .claim("uid", usuario.getId())
                .claim("roles", List.of(usuario.getRol().getNombre()))
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return new AuthResponse(token, "Bearer", expiresIn, usuarioService.toModel(usuario));
    }
}
