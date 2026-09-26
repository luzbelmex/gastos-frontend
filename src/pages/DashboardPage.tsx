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
      <Card className="overflow-hidden border-0 bg-slate-900 text-white shadow-lg shadow-emerald-950/30">
        <Card.Body className="p-4 p-sm-5 lg:p-5">
          <Row className="g-4 align-items-center">
            <Col lg={7}>
              <Badge
                bg="success"
                className="mb-3 rounded-pill px-3 py-2 text-uppercase"
              >
                Plataforma personal de gastos
              </Badge>
              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Tu dashboard inicial para entender mejor tus finanzas mes a mes.
              </h1>
              <p className="mb-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                Esta primera versión del frontend prioriza una navegación
                limpia, responsive y lista para conectar con tu API cuando
                definas la lógica de autenticación y gestión de gastos.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
                >
                  Ir a login
                </Link>
                <Button
                  as="a"
                  href={apiBaseUrl}
                  variant="outline-light"
                  className="rounded-pill px-4"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver base de API configurada
                </Button>
              </div>
            </Col>
            <Col lg={5}>
              <div className="rounded-4 border border-emerald-400/20 bg-slate-950/70 p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-300">
                    <FontAwesomeIcon icon={faShieldHeart} size="lg" />
                  </div>
                  <div>
                    <p className="mb-1 text-sm uppercase tracking-[0.2em] text-emerald-300">
                      Configuración actual
                    </p>
                    <h2 className="mb-0 text-xl font-semibold text-white">
                      Frontend preparado
                    </h2>
                  </div>
                </div>
                <ListGroup variant="flush">
                  <ListGroup.Item className="border-slate-800 bg-transparent px-0 text-slate-300">
                    React + TypeScript con Vite
                  </ListGroup.Item>
                  <ListGroup.Item className="border-slate-800 bg-transparent px-0 text-slate-300">
                    Router listo para crecer por módulos
                  </ListGroup.Item>
                  <ListGroup.Item className="border-slate-800 bg-transparent px-0 text-slate-300">
                    Tailwind + React Bootstrap coexistiendo sin conflicto
                  </ListGroup.Item>
                  <ListGroup.Item className="border-slate-800 bg-transparent px-0 text-slate-300">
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
            <Card className="h-100 border-slate-800 bg-slate-900/80 text-white shadow-sm">
              <Card.Body className="p-4">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-300">
                  <FontAwesomeIcon icon={icon} />
                </div>
                <Card.Title className="mb-3 text-xl font-semibold text-white">
                  {title}
                </Card.Title>
                <Card.Text className="mb-0 text-slate-300">{text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default DashboardPage
