// Datos estaticos de HuertoHogar (simulados, no hay backend todavia)

export const productos = [
  {
    codigo: "FR001",
    nombre: "Manzanas Fuji",
    categoria: "Frutas Frescas",
    precio: 1200,
    unidad: "kilo",
    stock: 150,
    origen: "Valle del Maule",
    descripcion: "Manzanas Fuji crujientes y dulces, cultivadas en el Valle del Maule. Perfectas para meriendas saludables o como ingrediente en postres. Textura firme y sabor equilibrado entre dulce y acido.",
    sostenible: "Cultivo con riego tecnificado que reduce el consumo de agua.",
    receta: "Corta en cubos y mezcla con avena y miel para un desayuno rapido."
  },
  {
    codigo: "FR002",
    nombre: "Naranjas Valencia",
    categoria: "Frutas Frescas",
    precio: 1000,
    unidad: "kilo",
    stock: 200,
    origen: "Region de Valparaiso",
    descripcion: "Jugosas y ricas en vitamina C, ideales para zumos frescos y refrescantes. Cultivadas en condiciones climaticas optimas que aseguran su dulzura y jugosidad.",
    sostenible: "Productores adheridos a practicas de riego responsable.",
    receta: "Exprime dos naranjas y mezcla con jengibre para un jugo energizante."
  },
  {
    codigo: "FR003",
    nombre: "Platanos Cavendish",
    categoria: "Frutas Frescas",
    precio: 800,
    unidad: "kilo",
    stock: 250,
    origen: "Importacion controlada",
    descripcion: "Platanos maduros y dulces, perfectos para el desayuno o como snack energetico. Ricos en potasio y vitaminas, ideales para mantener una dieta equilibrada.",
    sostenible: "Proveedores certificados en comercio justo.",
    receta: "Congela y licua con leche para un batido cremoso sin azucar agregada."
  },
  {
    codigo: "VR001",
    nombre: "Zanahorias Organicas",
    categoria: "Verduras Orgánicas",
    precio: 900,
    unidad: "kilo",
    stock: 100,
    origen: "Region de O'Higgins",
    descripcion: "Zanahorias crujientes cultivadas sin pesticidas en la Region de O'Higgins. Excelente fuente de vitamina A y fibra, ideales para ensaladas, jugos o como snack saludable.",
    sostenible: "Cultivo organico certificado, sin pesticidas ni quimicos.",
    receta: "Ralla y agrega a una ensalada con limon y aceite de oliva."
  },
  {
    codigo: "VR002",
    nombre: "Espinacas Frescas",
    categoria: "Verduras Orgánicas",
    precio: 700,
    unidad: "bolsa de 500g",
    stock: 80,
    origen: "Region Metropolitana",
    descripcion: "Espinacas frescas y nutritivas, perfectas para ensaladas y batidos verdes. Cultivadas bajo practicas organicas que garantizan su calidad y valor nutricional.",
    sostenible: "Cultivo bajo practicas organicas certificadas.",
    receta: "Mezcla con platano y agua para un batido verde energizante."
  },
  {
    codigo: "VR003",
    nombre: "Pimientos Tricolores",
    categoria: "Verduras Orgánicas",
    precio: 1500,
    unidad: "kilo",
    stock: 120,
    origen: "Region de Valparaiso",
    descripcion: "Pimientos rojos, amarillos y verdes, ideales para salteados y platos coloridos. Ricos en antioxidantes y vitaminas, agregan un toque vibrante y saludable a cualquier receta.",
    sostenible: "Agricultores locales con manejo integrado de plagas.",
    receta: "Saltea en tiras con un poco de aceite de oliva y oregano."
  },
  {
    codigo: "PO001",
    nombre: "Miel Organica",
    categoria: "Productos Orgánicos",
    precio: 5000,
    unidad: "frasco de 500g",
    stock: 50,
    origen: "Apicultores locales",
    descripcion: "Miel pura y organica producida por apicultores locales. Rica en antioxidantes y con un sabor inigualable, perfecta para endulzar de manera natural tus comidas y bebidas.",
    sostenible: "Apicultura responsable que protege a las abejas nativas.",
    receta: "Agrega una cucharada al yogur natural con frutos secos."
  },
  {
    codigo: "PO003",
    nombre: "Quinua Organica",
    categoria: "Productos Orgánicos",
    precio: 3500,
    unidad: "bolsa de 1kg",
    stock: 60,
    origen: "Altiplano chileno",
    descripcion: "Quinua organica rica en proteinas, cultivada de forma tradicional en el altiplano. Ideal para ensaladas, guisos y platos vegetarianos.",
    sostenible: "Cultivo ancestral que preserva la biodiversidad del altiplano.",
    receta: "Cocina como arroz y mezcla con verduras salteadas."
  },
  {
    codigo: "PL001",
    nombre: "Leche Entera",
    categoria: "Productos Lácteos",
    precio: 1200,
    unidad: "litro",
    stock: 90,
    origen: "Granjas del sur de Chile",
    descripcion: "Leche entera fresca proveniente de granjas locales que se dedican a la produccion responsable. Rica en calcio y nutrientes esenciales para toda la familia.",
    sostenible: "Granjas con manejo responsable de praderas.",
    receta: "Ideal para preparar salsas bechamel o un vaso de leche con cereales."
  }
];

export const categorias = ["Todas", "Frutas Frescas", "Verduras Orgánicas", "Productos Orgánicos", "Productos Lácteos"];

// Tiendas fisicas de HuertoHogar (para la vista Nosotros / mapa)
export const tiendas = [
  { ciudad: "Santiago", direccion: "Av. Providencia 1234, Santiago" },
  { ciudad: "Puerto Montt", direccion: "Av. Angelmo 456, Puerto Montt" },
  { ciudad: "Villarrica", direccion: "Camino Internacional 789, Villarrica" },
  { ciudad: "Nacimiento", direccion: "Calle Prat 321, Nacimiento" },
  { ciudad: "Viña del Mar", direccion: "Av. San Martin 654, Viña del Mar" },
  { ciudad: "Valparaíso", direccion: "Av. Errazuriz 987, Valparaíso" },
  { ciudad: "Concepción", direccion: "Av. O'Higgins 111, Concepción" }
];

// Articulos del blog (contenido educativo que pide el pdf)
export const blogPosts = [
  {
    id: "b1",
    titulo: "5 beneficios de comer frutas y verduras de temporada",
    resumen: "Comer productos de temporada mejora el sabor, el precio y el impacto ambiental de tu alimentacion.",
    fecha: "2026-03-10",
    contenido: "Comprar frutas y verduras de temporada tiene multiples beneficios: suelen ser mas economicas, tienen mejor sabor porque se cosechan en su punto optimo, y su transporte genera menos huella de carbono al no requerir largas cadenas de frio. Ademas, aportan mas nutrientes porque no pierden propiedades por almacenamiento prolongado. En HuertoHogar seleccionamos cada semana los productos que estan en su mejor momento para ofrecerte la mejor calidad al mejor precio."
  },
  {
    id: "b2",
    titulo: "Que significa que un producto sea organico",
    resumen: "Te explicamos por que los cultivos organicos son mejores para tu salud y para el campo chileno.",
    fecha: "2026-02-18",
    contenido: "Un producto organico se cultiva sin el uso de pesticidas sinteticos ni fertilizantes quimicos. Esto protege la biodiversidad del suelo, reduce la contaminacion de las napas subterraneas y entrega alimentos libres de residuos quimicos. En HuertoHogar trabajamos con agricultores locales certificados para asegurar que cada verdura organica que compras cumpla con estos estandares."
  },
  {
    id: "b3",
    titulo: "Como reducir tu huella de carbono comprando local",
    resumen: "Cada compra a productores locales reduce el transporte y apoya a las comunidades del campo chileno.",
    fecha: "2026-01-05",
    contenido: "Cuando compras productos locales, reduces la distancia que recorren los alimentos hasta tu mesa, lo que disminuye las emisiones de CO2 asociadas al transporte. Ademas, apoyas directamente a agricultores y comunidades rurales de Chile, fortaleciendo la economia local y fomentando practicas agricolas sostenibles."
  }
];

// Ventas de ejemplo (no hay carrito/checkout todavia, solo se muestra la vista del admin)
export const ventasEjemplo = [
  { id: "V001", cliente: "Camila Rojas", fecha: "2026-08-02", total: 12500, estado: "Entregado" },
  { id: "V002", cliente: "Pedro Silva", fecha: "2026-08-15", total: 8300, estado: "En preparación" },
  { id: "V003", cliente: "Josefa Muñoz", fecha: "2026-08-20", total: 21400, estado: "En camino" },
  { id: "V004", cliente: "Diego Fuentes", fecha: "2026-08-28", total: 5600, estado: "Entregado" }
];
