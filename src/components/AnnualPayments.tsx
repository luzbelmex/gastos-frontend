import { Card, ListGroup } from 'react-bootstrap'
import type { SupportingRow } from '../api/months'
import { formatAmount } from '../utils/amount.ts'
import { formatDisplayDate } from '../utils/date.ts'

function AnnualPayments({ rows }: { rows: SupportingRow[] }) {
  return (
    <Card className="app-card h-100 shadow-sm">
      <Card.Body>
        <Card.Title className="app-heading">Pagos anuales</Card.Title>
        <ListGroup variant="flush">
          {rows.length ? (
            rows.map(({ values }, index) => (
              <ListGroup.Item key={index} className="app-list-item px-0">
                <p>
                  {typeof values.Concepto === 'string' ? values.Concepto : '—'}{' '}
                  -{' '}
                  <strong>
                    {formatAmount(
                      typeof values.Importe === 'number' ? values.Importe : null
                    )}
                  </strong>
                  {' - '}
                  {typeof values.Fecha === 'string'
                    ? formatDisplayDate(values.Fecha)
                    : '—'}
                </p>
              </ListGroup.Item>
            ))
          ) : (
            <ListGroup.Item className="app-list-item px-0">
              Sin pagos anuales todavía.
            </ListGroup.Item>
          )}
        </ListGroup>
      </Card.Body>
    </Card>
  )
}

export default AnnualPayments
