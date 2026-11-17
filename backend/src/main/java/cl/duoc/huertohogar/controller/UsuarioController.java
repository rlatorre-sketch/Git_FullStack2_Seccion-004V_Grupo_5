package cl.duoc.huertohogar.controller;

import cl.duoc.huertohogar.model.UsuarioModel;
import cl.duoc.huertohogar.security.CurrentUser;
import cl.duoc.huertohogar.service.UsuarioService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** CRUD de usuarios (administración): solo ADMIN, salvo /me que puede usar cualquier sesión. */
@RestController
@RequestMapping("/api/usuarios")
@PreAuthorize("hasRole('ADMIN')")
public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public UsuarioModel me(@AuthenticationPrincipal Jwt jwt) {
        return service.obtener(CurrentUser.from(jwt).id());
    }

    @GetMapping
    public List<UsuarioModel> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public UsuarioModel obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    public ResponseEntity<UsuarioModel> crear(@Valid @RequestBody UsuarioModel model) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(model));
    }

    @PutMapping("/{id}")
    public UsuarioModel actualizar(@PathVariable Long id, @Valid @RequestBody UsuarioModel model) {
        return service.actualizar(id, model);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
