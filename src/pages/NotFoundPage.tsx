import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <Card className="app-card mx-auto max-w-xl text-center shadow-sm">
      <Card.Body className="p-5">
        <h1 className="app-heading">Página no encontrada</h1>
        <p className="app-muted">La ruta solicitada no existe.</p>
        <Link to="/" className="app-submit-button rounded px-3 py-2">
          Ir al dashboard
        </Link>
      </Card.Body>
    </Card>
  )
}

export default NotFoundPage
