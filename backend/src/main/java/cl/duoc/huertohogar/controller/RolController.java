package cl.duoc.huertohogar.controller;

import cl.duoc.huertohogar.model.RolModel;
import cl.duoc.huertohogar.service.RolService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** CRUD de roles: solo ADMIN. */
@RestController
@RequestMapping("/api/roles")
@PreAuthorize("hasRole('ADMIN')")
public class RolController {

    private final RolService service;

    public RolController(RolService service) {
        this.service = service;
    }

    @GetMapping
    public List<RolModel> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public RolModel obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    public ResponseEntity<RolModel> crear(@Valid @RequestBody RolModel model) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(model));
    }

    @PutMapping("/{id}")
    public RolModel actualizar(@PathVariable Long id, @Valid @RequestBody RolModel model) {
        return service.actualizar(id, model);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
