package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Categoria;
import cl.duoc.huertohogar.exception.ConflictException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.CategoriaModel;
import cl.duoc.huertohogar.repository.CategoriaRepository;
import cl.duoc.huertohogar.repository.ProductoRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoriaService {

    private final CategoriaRepository categorias;
    private final ProductoRepository productos;

    public CategoriaService(CategoriaRepository categorias, ProductoRepository productos) {
        this.categorias = categorias;
        this.productos = productos;
    }

    @Transactional(readOnly = true)
    public List<CategoriaModel> listar() {
        return categorias.findAll().stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public CategoriaModel obtener(Long id) {
        return toModel(buscar(id));
    }

    @Transactional
    public CategoriaModel crear(CategoriaModel model) {
        String nombre = model.nombre().trim();
        if (categorias.findByNombreIgnoreCase(nombre).isPresent()) {
            throw new ConflictException("Ya existe una categoría con ese nombre");
        }
        Categoria categoria = new Categoria();
        categoria.setNombre(nombre);
        categoria.setDescripcion(model.descripcion());
        return toModel(categorias.save(categoria));
    }

    @Transactional
    public CategoriaModel actualizar(Long id, CategoriaModel model) {
        Categoria categoria = buscar(id);
        String nombre = model.nombre().trim();
        categorias.findByNombreIgnoreCase(nombre)
                .filter(otra -> !otra.getId().equals(id))
                .ifPresent(otra -> {
                    throw new ConflictException("Ya existe una categoría con ese nombre");
                });
        categoria.setNombre(nombre);
        categoria.setDescripcion(model.descripcion());
        return toModel(categorias.save(categoria));
    }

    @Transactional
    public void eliminar(Long id) {
        Categoria categoria = buscar(id);
        if (productos.existsByCategoriaId(id)) {
            throw new ConflictException("No se puede eliminar una categoría con productos");
        }
        categorias.delete(categoria);
    }

    private Categoria buscar(Long id) {
        return categorias.findById(id).orElseThrow(() -> new NotFoundException("Categoría no encontrada"));
    }

    private CategoriaModel toModel(Categoria categoria) {
        return new CategoriaModel(categoria.getId(), categoria.getNombre(), categoria.getDescripcion());
    }
}
