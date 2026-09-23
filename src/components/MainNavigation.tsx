import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChartLine,
  faRightToBracket,
  faWallet,
} from '@fortawesome/free-solid-svg-icons'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-emerald-500 text-slate-950'
      : 'text-slate-200 hover:bg-slate-800 hover:text-white',
  ].join(' ')

function MainNavigation() {
  return (
    <Navbar
      expand="lg"
      className="border-b border-slate-800 bg-slate-950/90 shadow-sm backdrop-blur"
    >
      <Container>
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
            <FontAwesomeIcon icon={faWallet} />
          </span>
          Gastos Frontend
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
            <NavLink to="/login" className={navLinkClassName}>
              <FontAwesomeIcon icon={faRightToBracket} />
              Login
            </NavLink>
          </Nav>
          <NavLink
            to="/login"
            className="rounded-pill bg-success px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-emerald-400"
          >
            Ingresar
          </NavLink>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MainNavigation
