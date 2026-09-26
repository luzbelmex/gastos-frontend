import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons'
import type { FormEvent } from 'react'
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap'

function LoginPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <Row className="justify-content-center py-3 py-sm-4">
      <Col md={10} lg={7} xl={5}>
        <Card className="app-card shadow-lg">
          <Card.Body className="p-4 p-sm-5">
            <div className="mb-4 text-center">
              <span className="app-feature-icon mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full">
                <FontAwesomeIcon icon={faLock} size="lg" />
              </span>
              <h1 className="app-heading mb-2 text-3xl font-semibold">
                Inicia sesión
              </h1>
              <p className="app-muted mb-0">
                Pantalla inicial de acceso lista para conectar autenticación
                real más adelante.
              </p>
            </div>

            <Alert variant="success" className="app-alert border-0">
              Esta vista es demostrativa: aún no procesa credenciales reales.
            </Alert>

            <Form className="space-y-4" onSubmit={handleSubmit}>
              <Form.Group controlId="email">
                <Form.Label className="app-label">
                  Correo electrónico
                </Form.Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </span>
                  <Form.Control
                    type="email"
                    placeholder="tu-correo@ejemplo.com"
                    className="app-input rounded-3 py-3 pl-10"
                  />
                </div>
              </Form.Group>

              <Form.Group controlId="password">
                <Form.Label className="app-label">Contraseña</Form.Label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <FontAwesomeIcon icon={faLock} />
                  </span>
                  <Form.Control
                    type="password"
                    placeholder="••••••••"
                    className="app-input rounded-3 py-3 pl-10"
                  />
                </div>
              </Form.Group>

              <div className="d-grid pt-2">
                <Button
                  type="submit"
                  variant="success"
                  className="app-submit-button rounded-pill py-3 font-medium"
                >
                  Continuar
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}

export default LoginPage
