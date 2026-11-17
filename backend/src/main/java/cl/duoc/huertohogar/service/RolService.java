package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Rol;
import cl.duoc.huertohogar.exception.ConflictException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.RolModel;
import cl.duoc.huertohogar.repository.RolRepository;
import cl.duoc.huertohogar.repository.UsuarioRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RolService {

    private final RolRepository roles;
    private final UsuarioRepository usuarios;

    public RolService(RolRepository roles, UsuarioRepository usuarios) {
        this.roles = roles;
        this.usuarios = usuarios;
    }

    @Transactional(readOnly = true)
    public List<RolModel> listar() {
        return roles.findAll().stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public RolModel obtener(Long id) {
        return toModel(buscar(id));
    }

    @Transactional
    public RolModel crear(RolModel model) {
        String nombre = normalizar(model.nombre());
        if (roles.existsByNombreIgnoreCase(nombre)) {
            throw new ConflictException("Ya existe un rol con ese nombre");
        }
        Rol rol = new Rol();
        rol.setNombre(nombre);
        rol.setDescripcion(model.descripcion());
        return toModel(roles.save(rol));
    }

    @Transactional
    public RolModel actualizar(Long id, RolModel model) {
        Rol rol = buscar(id);
        String nombre = normalizar(model.nombre());
        roles.findByNombreIgnoreCase(nombre)
                .filter(otro -> !otro.getId().equals(id))
                .ifPresent(otro -> {
                    throw new ConflictException("Ya existe un rol con ese nombre");
                });
        rol.setNombre(nombre);
        rol.setDescripcion(model.descripcion());
        return toModel(roles.save(rol));
    }

    @Transactional
    public void eliminar(Long id) {
        Rol rol = buscar(id);
        if (rol.getNombre().equals("ADMIN") || rol.getNombre().equals("CLIENTE")) {
            throw new ConflictException("Los roles ADMIN y CLIENTE no se pueden eliminar");
        }
        if (usuarios.existsByRolId(id)) {
            throw new ConflictException("No se puede eliminar un rol con usuarios asignados");
        }
        roles.delete(rol);
    }

    private Rol buscar(Long id) {
        return roles.findById(id).orElseThrow(() -> new NotFoundException("Rol no encontrado"));
    }

    private String normalizar(String nombre) {
        return nombre.trim().toUpperCase();
    }

    private RolModel toModel(Rol rol) {
        return new RolModel(rol.getId(), rol.getNombre(), rol.getDescripcion());
    }
}
