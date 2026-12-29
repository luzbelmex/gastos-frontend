import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChartLine,
  faMoon,
  faRightToBracket,
  faRightFromBracket,
  faSun,
  faWallet,
} from '@fortawesome/free-solid-svg-icons'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.ts'

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'app-nav-link inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition',
    isActive ? 'app-nav-link-active' : 'app-nav-link-inactive',
  ].join(' ')

type MainNavigationProps = {
  theme: 'light' | 'dark'
  onThemeChange: () => void
}

function MainNavigation({ theme, onThemeChange }: MainNavigationProps) {
  const isDarkTheme = theme === 'dark'
  const { user, logout } = useAuth()

  return (
    <Navbar
      expand="lg"
      className="app-navbar sticky-top border-b shadow-sm backdrop-blur"
    >
      <Container>
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="app-brand flex items-center gap-2 text-lg font-semibold"
        >
          <span className="app-brand-icon flex h-10 w-10 items-center justify-center rounded-full">
            <FontAwesomeIcon icon={faWallet} />
          </span>
          Gastos
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="main-navigation"
          aria-label="Abrir navegación"
        />
        <Navbar.Collapse
          id="main-navigation"
          className="justify-content-between"
        >
          <Nav className="ms-auto me-lg-3 my-3 my-lg-0 items-lg-center gap-2">
            <NavLink to="/" end className={navLinkClassName}>
              <FontAwesomeIcon icon={faChartLine} />
              Dashboard
            </NavLink>
            {!user && (
              <NavLink to="/login" className={navLinkClassName}>
                <FontAwesomeIcon icon={faRightToBracket} />
                Login
              </NavLink>
            )}
          </Nav>
          <Button
            variant="outline-secondary"
            className="theme-toggle me-lg-3 rounded-pill"
            onClick={onThemeChange}
            aria-pressed={isDarkTheme}
            aria-label={
              isDarkTheme ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
          >
            <FontAwesomeIcon icon={isDarkTheme ? faSun : faMoon} />
            <span>{isDarkTheme ? 'Modo claro' : 'Modo oscuro'}</span>
          </Button>
          {user ? (
            <Button
              onClick={logout}
              className="app-login-link rounded-pill px-4 py-2 text-sm"
            >
              <FontAwesomeIcon icon={faRightFromBracket} /> Salir
            </Button>
          ) : (
            <NavLink
              to="/login"
              className="app-login-link rounded-pill px-4 py-2 text-center text-sm font-medium transition"
            >
              Ingresar
            </NavLink>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MainNavigation
