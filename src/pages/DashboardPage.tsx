import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowTrendUp,
  faBullseye,
  faChartPie,
  faShieldHeart,
} from '@fortawesome/free-solid-svg-icons'
import { Badge, Button, Card, Col, ListGroup, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { apiBaseUrl } from '../api/http.ts'

const overviewCards = [
  {
    title: 'Control mensual claro',
    text: 'Visualiza tus ingresos, gastos y metas con una vista simple desde el inicio.',
    icon: faChartPie,
  },
  {
    title: 'Seguimiento de hábitos',
    text: 'Identifica patrones y detecta oportunidades de ahorro con rapidez.',
    icon: faArrowTrendUp,
  },
  {
    title: 'Base lista para crecer',
    text: 'El frontend queda preparado para conectar autenticación, categorías y reportes.',
    icon: faBullseye,
  },
]

function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-5">
      <Card className="app-card overflow-hidden border-0 shadow-lg">
        <Card.Body className="p-4 p-sm-5 lg:p-5">
          <Row className="g-4 align-items-center">
            <Col lg={7}>
              <Badge
                bg="success"
                className="mb-3 rounded-pill px-3 py-2 text-uppercase"
              >
                Plataforma personal de gastos
              </Badge>
              <h1 className="app-heading mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Tu dashboard inicial para entender mejor tus finanzas mes a mes.
              </h1>
              <p className="app-muted mb-4 max-w-2xl text-base sm:text-lg">
                Esta primera versión del frontend prioriza una navegación
                limpia, responsive y lista para conectar con tu API cuando
                definas la lógica de autenticación y gestión de gastos.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/login"
                  className="app-primary-link inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition"
                >
                  Ir a login
                </Link>
                <Button
                  as="a"
                  href={apiBaseUrl}
                  variant="outline-secondary"
                  className="app-secondary-button rounded-pill px-4"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver base de API configurada
                </Button>
              </div>
            </Col>
            <Col lg={5}>
              <div className="app-inset rounded-4 border p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="app-feature-icon flex h-12 w-12 items-center justify-center rounded-3xl">
                    <FontAwesomeIcon icon={faShieldHeart} size="lg" />
                  </div>
                  <div>
                    <p className="app-accent mb-1 text-sm uppercase tracking-[0.2em]">
                      Configuración actual
                    </p>
                    <h2 className="app-heading mb-0 text-xl font-semibold">
                      Frontend preparado
                    </h2>
                  </div>
                </div>
                <ListGroup variant="flush">
                  <ListGroup.Item className="app-list-item px-0">
                    React + TypeScript con Vite
                  </ListGroup.Item>
                  <ListGroup.Item className="app-list-item px-0">
                    Router listo para crecer por módulos
                  </ListGroup.Item>
                  <ListGroup.Item className="app-list-item px-0">
                    Tailwind + React Bootstrap coexistiendo sin conflicto
                  </ListGroup.Item>
                  <ListGroup.Item className="app-list-item px-0">
                    Axios centralizado con variables de entorno
                  </ListGroup.Item>
                </ListGroup>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Row className="g-4">
        {overviewCards.map(({ title, text, icon }) => (
          <Col key={title} md={6} xl={4}>
            <Card className="app-card h-100 shadow-sm">
              <Card.Body className="p-4">
                <div className="app-feature-icon mb-3 flex h-12 w-12 items-center justify-center rounded-3xl">
                  <FontAwesomeIcon icon={icon} />
                </div>
                <Card.Title className="app-heading mb-3 text-xl font-semibold">
                  {title}
                </Card.Title>
                <Card.Text className="app-muted mb-0">{text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default DashboardPage
