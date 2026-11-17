package cl.duoc.huertohogar.controller;

import cl.duoc.huertohogar.model.CarritoModel;
import cl.duoc.huertohogar.security.CurrentUser;
import cl.duoc.huertohogar.service.CarritoService;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

/** Cada usuario gestiona sus carritos; el ADMIN puede ver y administrar todos. */
@RestController
@RequestMapping("/api/carritos")
public class CarritoController {

    private final CarritoService service;

    public CarritoController(CarritoService service) {
        this.service = service;
    }

    @GetMapping
    public List<CarritoModel> listar(@AuthenticationPrincipal Jwt jwt) {
        return service.listar(CurrentUser.from(jwt));
    }

    @GetMapping("/mi-carrito")
    public CarritoModel miCarrito(@AuthenticationPrincipal Jwt jwt) {
        return service.miCarrito(CurrentUser.from(jwt));
    }

    @GetMapping("/{id}")
    public CarritoModel obtener(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        return service.obtener(id, CurrentUser.from(jwt));
    }

    @PostMapping
    public ResponseEntity<CarritoModel> crear(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(CurrentUser.from(jwt)));
    }

    @PutMapping("/{id}")
    public CarritoModel actualizar(@PathVariable Long id, @RequestBody CarritoModel model,
            @AuthenticationPrincipal Jwt jwt) {
        return service.actualizar(id, model, CurrentUser.from(jwt));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        service.eliminar(id, CurrentUser.from(jwt));
        return ResponseEntity.noContent().build();
    }
}
