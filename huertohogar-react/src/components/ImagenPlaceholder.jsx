// Recuadro gris con el nombre del producto (todavia no hay imagenes reales)
function ImagenPlaceholder({ texto, alto }) {
  return (
    <div
      className="card-img-top d-flex align-items-center justify-content-center"
      style={alto ? { height: alto } : undefined}
    >
      <span className="text-muted">{texto}</span>
    </div>
  )
}

export default ImagenPlaceholder
