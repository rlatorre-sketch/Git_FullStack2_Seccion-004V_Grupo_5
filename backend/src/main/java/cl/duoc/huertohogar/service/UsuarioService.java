package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Rol;
import cl.duoc.huertohogar.entity.Usuario;
import cl.duoc.huertohogar.exception.BadRequestException;
import cl.duoc.huertohogar.exception.ConflictException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.RegisterRequest;
import cl.duoc.huertohogar.model.UsuarioModel;
import cl.duoc.huertohogar.repository.RolRepository;
import cl.duoc.huertohogar.repository.UsuarioRepository;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UsuarioService {

    private static final int PASSWORD_MIN = 6;

    private final UsuarioRepository usuarios;
    private final RolRepository roles;
    private final PasswordEncoder encoder;

    public UsuarioService(UsuarioRepository usuarios, RolRepository roles, PasswordEncoder encoder) {
        this.usuarios = usuarios;
        this.roles = roles;
        this.encoder = encoder;
    }

    @Transactional(readOnly = true)
    public List<UsuarioModel> listar() {
        return usuarios.findAll().stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public UsuarioModel obtener(Long id) {
        return toModel(buscar(id));
    }

    @Transactional
    public UsuarioModel crear(UsuarioModel model) {
        validarPassword(model.password(), true);
        String email = normalizarEmail(model.email());
        if (usuarios.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("Este correo ya está registrado");
        }
        Usuario usuario = new Usuario();
        usuario.setNombre(model.nombre().trim());
        usuario.setEmail(email);
        usuario.setPassword(encoder.encode(model.password()));
        usuario.setActivo(model.activo() == null || model.activo());
        usuario.setRol(buscarRol(model.rolId()));
        return toModel(usuarios.save(usuario));
    }

    @Transactional
    public UsuarioModel actualizar(Long id, UsuarioModel model) {
        Usuario usuario = buscar(id);
        String email = normalizarEmail(model.email());
        usuarios.findByEmailIgnoreCase(email)
                .filter(otro -> !otro.getId().equals(id))
                .ifPresent(otro -> {
                    throw new ConflictException("Este correo ya está registrado");
                });
        usuario.setNombre(model.nombre().trim());
        usuario.setEmail(email);
        if (model.password() != null && !model.password().isBlank()) {
            validarPassword(model.password(), false);
            usuario.setPassword(encoder.encode(model.password()));
        }
        if (model.activo() != null) {
            usuario.setActivo(model.activo());
        }
        usuario.setRol(buscarRol(model.rolId()));
        return toModel(usuarios.save(usuario));
    }

    @Transactional
    public void eliminar(Long id) {
        usuarios.delete(buscar(id));
    }

    /** Registro público: siempre crea un usuario con rol CLIENTE. */
    @Transactional
    public UsuarioModel registrarCliente(RegisterRequest request) {
        String email = normalizarEmail(request.email());
        if (usuarios.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("Este correo ya está registrado");
        }
        Rol cliente = roles.findByNombreIgnoreCase("CLIENTE")
                .orElseThrow(() -> new IllegalStateException("Falta el rol CLIENTE"));
        Usuario usuario = new Usuario();
        usuario.setNombre(request.nombre().trim());
        usuario.setEmail(email);
        usuario.setPassword(encoder.encode(request.password()));
        usuario.setActivo(true);
        usuario.setRol(cliente);
        return toModel(usuarios.save(usuario));
    }

    private Usuario buscar(Long id) {
        return usuarios.findById(id).orElseThrow(() -> new NotFoundException("Usuario no encontrado"));
    }

    private Rol buscarRol(Long rolId) {
        return roles.findById(rolId).orElseThrow(() -> new NotFoundException("Rol no encontrado"));
    }

    private String normalizarEmail(String email) {
        return email.trim().toLowerCase();
    }

    private void validarPassword(String password, boolean obligatoria) {
        if (password == null || password.isBlank()) {
            if (obligatoria) {
                throw new BadRequestException("La contraseña es obligatoria");
            }
            return;
        }
        if (password.length() < PASSWORD_MIN || password.length() > 72) {
            throw new BadRequestException("La contraseña debe tener entre 6 y 72 caracteres");
        }
    }

    public UsuarioModel toModel(Usuario usuario) {
        return new UsuarioModel(usuario.getId(), usuario.getNombre(), usuario.getEmail(), null,
                usuario.isActivo(), usuario.getRol().getId(), usuario.getRol().getNombre());
    }
}
