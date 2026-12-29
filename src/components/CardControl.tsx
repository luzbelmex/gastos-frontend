import { Card } from 'react-bootstrap'
import type { SupportingRow } from '../api/months'

function CardControl({ rows }: { rows: SupportingRow[] }) {
  return (
    <Card className="app-card h-100 shadow-sm">
      <Card.Body>
        <Card.Title className="app-heading">Control de tarjeta</Card.Title>
        <dl className="app-summary-grid mb-0">
          <dt>Tarjetas cargadas</dt>
          <dd>{rows.length}</dd>
          <dt>Estado</dt>
          <dd>{rows.length ? 'Con datos' : 'Sin tarjetas registradas'}</dd>
        </dl>
      </Card.Body>
    </Card>
  )
}

export default CardControl
