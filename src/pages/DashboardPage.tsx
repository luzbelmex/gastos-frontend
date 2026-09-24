import { Row, Col, Card, Button, ListGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWallet, faArrowTrendUp, faPiggyBank } from '@fortawesome/free-solid-svg-icons';

function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Dashboard</p>
            <h1 className="text-2xl font-bold text-slate-800">Mis gastos</h1>
          </div>
          <Button variant="primary">+ Nuevo gasto</Button>
        </header>

        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted">Balance</span>
                    <h3 className="mt-2 mb-0">$12,450</h3>
                  </div>
                  <div className="rounded-2 bg-primary-subtle p-3 text-primary">
                    <FontAwesomeIcon icon={faWallet} size="lg" />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted">Ingresos</span>
                    <h3 className="mt-2 mb-0">$18,200</h3>
                  </div>
                  <div className="rounded-2 bg-success-subtle p-3 text-success">
                    <FontAwesomeIcon icon={faArrowTrendUp} size="lg" />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted">Ahorro</span>
                    <h3 className="mt-2 mb-0">$5,750</h3>
                  </div>
                  <div className="rounded-2 bg-warning-subtle p-3 text-warning">
                    <FontAwesomeIcon icon={faPiggyBank} size="lg" />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={8}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-0 py-3">
                <h5 className="mb-0">Últimos movimientos</h5>
              </Card.Header>
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Supermercado</strong>
                    <div className="text-muted small">Hoy</div>
                  </div>
                  <span className="text-danger fw-semibold">-$420.00</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Salario</strong>
                    <div className="text-muted small">Ayer</div>
                  </div>
                  <span className="text-success fw-semibold">+$3,500.00</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Internet</strong>
                    <div className="text-muted small">03 Sep</div>
                  </div>
                  <span className="text-danger fw-semibold">-$299.00</span>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-0 py-3">
                <h5 className="mb-0">Resumen</h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <small className="text-muted">Gastos del mes</small>
                  <p className="fw-bold fs-4 mb-0">$5,620</p>
                </div>
                <div className="mb-3">
                  <small className="text-muted">Meta de ahorro</small>
                  <p className="fw-bold fs-4 mb-0">68%</p>
                </div>
                <Button variant="outline-primary" className="w-100">
                  Ver reportes
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default DashboardPage;
