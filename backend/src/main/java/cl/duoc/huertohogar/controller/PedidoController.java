package cl.duoc.huertohogar.controller;

import cl.duoc.huertohogar.model.CheckoutRequest;
import cl.duoc.huertohogar.model.PedidoModel;
import cl.duoc.huertohogar.security.CurrentUser;
import cl.duoc.huertohogar.service.PedidoService;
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

/** Pedidos: el cliente compra (checkout) y ve los suyos; el ADMIN los administra todos. */
@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @GetMapping
    public List<PedidoModel> listar(@AuthenticationPrincipal Jwt jwt) {
        return service.listar(CurrentUser.from(jwt));
    }

    @GetMapping("/{id}")
    public PedidoModel obtener(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        return service.obtener(id, CurrentUser.from(jwt));
    }

    @PostMapping("/checkout")
    public ResponseEntity<PedidoModel> checkout(@Valid @RequestBody CheckoutRequest request,
            @AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.checkout(request.carritoId(), CurrentUser.from(jwt)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public PedidoModel actualizarEstado(@PathVariable Long id, @RequestBody PedidoModel model) {
        return service.actualizarEstado(id, model);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
