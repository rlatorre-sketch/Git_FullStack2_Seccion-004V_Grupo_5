import { Link } from 'react-router-dom'

// Enlace con aspecto de boton de Bootstrap (mantiene la semantica de <a>, a diferencia de <Button as={Link}>)
function BotonLink({ variant = 'primary', size, className = '', children, ...props }) {
  const clases = ['btn', `btn-${variant}`, size && `btn-${size}`, className].filter(Boolean).join(' ')
  return (
    <Link className={clases} {...props}>
      {children}
    </Link>
  )
}

export default BotonLink
