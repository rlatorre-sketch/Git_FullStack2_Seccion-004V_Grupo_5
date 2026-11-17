package cl.duoc.huertohogar.service;

import cl.duoc.huertohogar.entity.Categoria;
import cl.duoc.huertohogar.entity.Producto;
import cl.duoc.huertohogar.exception.BadRequestException;
import cl.duoc.huertohogar.exception.NotFoundException;
import cl.duoc.huertohogar.model.ProductoModel;
import cl.duoc.huertohogar.repository.CategoriaRepository;
import cl.duoc.huertohogar.repository.ProductoRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductoService {

    private final ProductoRepository productos;
    private final CategoriaRepository categorias;

    public ProductoService(ProductoRepository productos, CategoriaRepository categorias) {
        this.productos = productos;
        this.categorias = categorias;
    }

    @Transactional(readOnly = true)
    public List<ProductoModel> listar() {
        return productos.findAll().stream().map(this::toModel).toList();
    }

    @Transactional(readOnly = true)
    public ProductoModel obtener(Long id) {
        return toModel(buscar(id));
    }

    @Transactional
    public ProductoModel crear(ProductoModel model) {
        Producto producto = new Producto();
        copiar(model, producto);
        return toModel(productos.save(producto));
    }

    @Transactional
    public ProductoModel actualizar(Long id, ProductoModel model) {
        Producto producto = buscar(id);
        copiar(model, producto);
        return toModel(productos.save(producto));
    }

    @Transactional
    public void eliminar(Long id) {
        productos.delete(buscar(id));
    }

    private void copiar(ProductoModel model, Producto producto) {
        producto.setNombre(model.nombre().trim());
        producto.setPrecio(model.precio());
        producto.setStock(model.stock());
        producto.setDescripcion(model.descripcion());
        producto.setImagen(model.imagen());
        producto.setCategoria(resolverCategoria(model));
    }

    private Categoria resolverCategoria(ProductoModel model) {
        if (model.categoriaId() != null) {
            return categorias.findById(model.categoriaId())
                    .orElseThrow(() -> new NotFoundException("Categoría no encontrada"));
        }
        if (model.categoria() != null && !model.categoria().isBlank()) {
            String nombre = model.categoria().trim();
            return categorias.findByNombreIgnoreCase(nombre).orElseGet(() -> {
                Categoria nueva = new Categoria();
                nueva.setNombre(nombre);
                return categorias.save(nueva);
            });
        }
        throw new BadRequestException("Debes indicar la categoría (categoriaId o categoria)");
    }

    private Producto buscar(Long id) {
        return productos.findById(id).orElseThrow(() -> new NotFoundException("Producto no encontrado"));
    }

    private ProductoModel toModel(Producto p) {
        return new ProductoModel(p.getId(), p.getNombre(), p.getPrecio(), p.getStock(),
                p.getDescripcion(), p.getImagen(), p.getCategoria().getId(), p.getCategoria().getNombre());
    }
}
