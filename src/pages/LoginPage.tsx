import { Form, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <Card.Body className="p-5">
          <div className="mb-4 text-center">
            <h2 className="fw-bold text-slate-800">Bienvenido</h2>
            <p className="text-muted mb-0">Inicia sesión en tu cuenta</p>
          </div>

          <Form>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control type="email" placeholder="tu@correo.com" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" placeholder="********" />
            </Form.Group>

            <Button variant="primary" className="w-100 mb-3">
              Iniciar sesión
            </Button>

            <div className="text-center small text-muted">
              ¿No tienes cuenta?{' '}
              <Link to="/" className="text-decoration-none">
                Ir al dashboard
              </Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default LoginPage;
