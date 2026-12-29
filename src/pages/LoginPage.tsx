import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

function LoginPage() {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (
      !email.includes('@') ||
      password.length < 8 ||
      (isRegistering && !name.trim())
    ) {
      setError(
        'Completa un correo válido, nombre (al registrarte) y contraseña de al menos 8 caracteres.'
      )
      return
    }
    setIsSubmitting(true)
    try {
      if (isRegistering) await register(name, email, password)
      else await login(email, password)
      navigate(
        (location.state as { from?: { pathname?: string } })?.from?.pathname ??
          '/'
      )
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'No fue posible iniciar sesión.'
      )
    } finally {
      setIsSubmitting(false)
    }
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
                {isRegistering ? 'Crea tu cuenta' : 'Inicia sesión'}
              </h1>
              <p className="app-muted mb-0">
                Accede a los registros mensuales con tu cuenta.
              </p>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form className="space-y-4" onSubmit={handleSubmit}>
              {isRegistering && (
                <Form.Group controlId="name">
                  <Form.Label className="app-label">Nombre</Form.Label>
                  <Form.Control
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="app-input rounded-3 py-3"
                    autoComplete="name"
                    required
                  />
                </Form.Group>
              )}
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
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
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
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={
                      isRegistering ? 'new-password' : 'current-password'
                    }
                    minLength={8}
                    required
                  />
                </div>
              </Form.Group>

              <div className="d-grid pt-2">
                <Button
                  type="submit"
                  variant="success"
                  className="app-submit-button rounded-pill py-3 font-medium"
                >
                  {isSubmitting
                    ? 'Enviando…'
                    : isRegistering
                      ? 'Registrarme'
                      : 'Continuar'}
                </Button>
              </div>
            </Form>
            <Button
              variant="link"
              disabled={isSubmitting}
              className="mt-3 w-100"
              onClick={() => {
                setIsRegistering((value) => !value)
                setError('')
              }}
            >
              {isRegistering
                ? '¿Ya tienes cuenta? Inicia sesión'
                : '¿No tienes cuenta? Regístrate'}
            </Button>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}

export default LoginPage
