package cl.duoc.huertohogar.controller;

import cl.duoc.huertohogar.model.ItemCarritoModel;
import cl.duoc.huertohogar.security.CurrentUser;
import cl.duoc.huertohogar.service.ItemCarritoService;
import jakarta.validation.Valid;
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

/** Productos dentro de un carrito: /api/carritos/{carritoId}/items. */
@RestController
@RequestMapping("/api/carritos/{carritoId}/items")
public class ItemCarritoController {

    private final ItemCarritoService service;

    public ItemCarritoController(ItemCarritoService service) {
        this.service = service;
    }

    @GetMapping
    public List<ItemCarritoModel> listar(@PathVariable Long carritoId, @AuthenticationPrincipal Jwt jwt) {
        return service.listar(carritoId, CurrentUser.from(jwt));
    }

    @GetMapping("/{itemId}")
    public ItemCarritoModel obtener(@PathVariable Long carritoId, @PathVariable Long itemId,
            @AuthenticationPrincipal Jwt jwt) {
        return service.obtener(carritoId, itemId, CurrentUser.from(jwt));
    }

    @PostMapping
    public ResponseEntity<ItemCarritoModel> agregar(@PathVariable Long carritoId,
            @Valid @RequestBody ItemCarritoModel model, @AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.agregar(carritoId, model, CurrentUser.from(jwt)));
    }

    @PutMapping("/{itemId}")
    public ItemCarritoModel actualizar(@PathVariable Long carritoId, @PathVariable Long itemId,
            @RequestBody ItemCarritoModel model, @AuthenticationPrincipal Jwt jwt) {
        return service.actualizar(carritoId, itemId, model, CurrentUser.from(jwt));
    }

    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> eliminar(@PathVariable Long carritoId, @PathVariable Long itemId,
            @AuthenticationPrincipal Jwt jwt) {
        service.eliminar(carritoId, itemId, CurrentUser.from(jwt));
        return ResponseEntity.noContent().build();
    }
}
