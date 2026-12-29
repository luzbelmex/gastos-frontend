import { useEffect, useState } from 'react'
import { Alert, Badge, Button, Card, Col, Row, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {
  getMonths,
  getSupportingData,
  type MonthSummary,
  type SupportingData,
} from '../api/months'
import AnnualPayments from '../components/AnnualPayments'
import CardControl from '../components/CardControl'
import CreateMonthModal from '../components/forms/CreateMonthModal'

function DashboardPage() {
  const [months, setMonths] = useState<MonthSummary[]>([])
  const [supporting, setSupporting] = useState<SupportingData>()
  const [error, setError] = useState('')
  const [showCreateMonth, setShowCreateMonth] = useState(false)

  useEffect(() => {
    Promise.all([getMonths(), getSupportingData()])
      .then(([loadedMonths, loadedSupporting]) => {
        setMonths(loadedMonths)
        setSupporting(loadedSupporting)
      })
      .catch(() =>
        setError(
          'No se pudieron cargar los datos. Confirma que el backend está disponible y que VITE_API_KEY coincide.'
        )
      )
  }, [])

  if (error) return <Alert variant="danger">{error}</Alert>
  if (!supporting) {
    return (
      <div className="py-5 text-center">
        <Spinner animation="border" />{' '}
        <span className="ms-2">Cargando dashboard…</span>
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <Card className="app-card border-0 shadow-lg">
        <Card.Body className="p-4 p-sm-5">
          <Badge bg="success" className="mb-3 rounded-pill px-3 py-2">
            Plataforma personal de gastos
          </Badge>
          <h1 className="app-heading mb-2 text-3xl font-semibold">
            Meses y planeación
          </h1>
          <p className="app-muted mb-0">
            Los datos pertenecen a tu cuenta y se cargan desde la API.
          </p>
          <div className="mt-4 d-flex flex-wrap gap-2">
            <Button onClick={() => setShowCreateMonth(true)}>
              Agregar mes
            </Button>
            <Link to="/pagos-mensuales" className="btn btn-primary">
              Ver pagos mensuales
            </Link>
            <Link to="/pagos-anuales" className="btn btn-outline-primary">
              Ver pagos anuales
            </Link>
            <Link to="/control-tarjetas" className="btn btn-outline-primary">
              Ver control de tarjetas
            </Link>
          </div>
        </Card.Body>
      </Card>

      <section aria-labelledby="months-heading">
        <h2
          id="months-heading"
          className="app-heading mb-3 text-2xl font-semibold"
        >
          Meses disponibles
        </h2>
        {!months.length ? (
          <Alert variant="info">
            No hay meses todavía. Agrega el primero para comenzar.
          </Alert>
        ) : (
          <Row className="g-3">
            {months.map((month) => (
              <Col key={`${month.year}-${month.month}`} sm={6} lg={4}>
                <Link
                  to={`/mes/${month.year}/${month.slug.split('-')[0]}`}
                  className="app-month-link d-block rounded-3 p-3"
                >
                  <strong>{month.title}</strong>
                  <span>{month.entryCount} movimiento(s)</span>
                </Link>
              </Col>
            ))}
          </Row>
        )}
      </section>
      <section aria-labelledby="planning-heading">
        <h2
          id="planning-heading"
          className="app-heading mb-3 text-2xl font-semibold"
        >
          Planeación
        </h2>
        <Row className="g-4">
          <Col lg={6}>
            <AnnualPayments rows={supporting.annualPayments} />
          </Col>
          <Col lg={6}>
            <CardControl rows={supporting.cardControl} />
          </Col>
        </Row>
      </section>
      <CreateMonthModal
        show={showCreateMonth}
        onHide={() => setShowCreateMonth(false)}
        onCreated={(record) =>
          setMonths((current) =>
            [
              ...current,
              {
                year: record.year,
                month: record.month,
                slug: record.slug,
                title: record.title,
                entryCount: record.entries.length,
              },
            ].sort(
              (left, right) =>
                left.year - right.year || left.month - right.month
            )
          )
        }
      />
    </div>
  )
}

export default DashboardPage
