package cl.duoc.huertohogar.config;

import cl.duoc.huertohogar.entity.Categoria;
import cl.duoc.huertohogar.entity.Producto;
import cl.duoc.huertohogar.entity.Rol;
import cl.duoc.huertohogar.entity.Usuario;
import cl.duoc.huertohogar.repository.CategoriaRepository;
import cl.duoc.huertohogar.repository.ProductoRepository;
import cl.duoc.huertohogar.repository.RolRepository;
import cl.duoc.huertohogar.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/** Carga datos iniciales: roles, administrador, categorías y los 3 productos del frontend. */
@Component
public class DataInitializer implements CommandLineRunner {

    private final RolRepository roles;
    private final UsuarioRepository usuarios;
    private final CategoriaRepository categorias;
    private final ProductoRepository productos;
    private final PasswordEncoder encoder;
    private final String adminNombre;
    private final String adminEmail;
    private final String adminPassword;

    public DataInitializer(RolRepository roles, UsuarioRepository usuarios, CategoriaRepository categorias,
            ProductoRepository productos, PasswordEncoder encoder,
            @Value("${app.admin.nombre}") String adminNombre,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {
        this.roles = roles;
        this.usuarios = usuarios;
        this.categorias = categorias;
        this.productos = productos;
        this.encoder = encoder;
        this.adminNombre = adminNombre;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    @Transactional
    public void run(String... args) {
        Rol admin = rol("ADMIN", "Administra la tienda");
        rol("CLIENTE", "Compra productos");

        if (!usuarios.existsByEmailIgnoreCase(adminEmail)) {
            Usuario usuario = new Usuario();
            usuario.setNombre(adminNombre);
            usuario.setEmail(adminEmail.toLowerCase());
            usuario.setPassword(encoder.encode(adminPassword));
            usuario.setActivo(true);
            usuario.setRol(admin);
            usuarios.save(usuario);
        }

        if (productos.count() == 0) {
            Categoria semillas = categoria("Semillas");
            Categoria herramientas = categoria("Herramientas");
            Categoria sustratos = categoria("Sustratos");

            producto("Semillas de Tomate Cherry Orgánico", 3990, 15, semillas,
                    "Semillas orgánicas de alto rendimiento ideales para huertos caseros y balcones.",
                    "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80");
            producto("Kit de Herramientas de Jardinería", 14990, 8, herramientas,
                    "Set ergonómico con pala, rastrillo y podadora de acero inoxidable.",
                    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80");
            producto("Tierra de Hojas Compostada 10L", 6990, 20, sustratos,
                    "Sustrato 100% natural rico en nutrientes para fortalecer las raíces de tus plantas.",
                    "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80");
        }
    }

    private Rol rol(String nombre, String descripcion) {
        return roles.findByNombreIgnoreCase(nombre).orElseGet(() -> {
            Rol rol = new Rol();
            rol.setNombre(nombre);
            rol.setDescripcion(descripcion);
            return roles.save(rol);
        });
    }

    private Categoria categoria(String nombre) {
        return categorias.findByNombreIgnoreCase(nombre).orElseGet(() -> {
            Categoria categoria = new Categoria();
            categoria.setNombre(nombre);
            return categorias.save(categoria);
        });
    }

    private void producto(String nombre, int precio, int stock, Categoria categoria,
            String descripcion, String imagen) {
        Producto producto = new Producto();
        producto.setNombre(nombre);
        producto.setPrecio(precio);
        producto.setStock(stock);
        producto.setCategoria(categoria);
        producto.setDescripcion(descripcion);
        producto.setImagen(imagen);
        productos.save(producto);
    }
}
