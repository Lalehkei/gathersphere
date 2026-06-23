import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

const AppNavbar = () => {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()

  return (
    <Navbar bg={theme === 'dark' ? 'dark' : 'light'} variant={theme} expand="lg" className="shadow-sm" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold">
          Gather<span className="text-primary">Sphere</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>
              Events
            </Nav.Link>
            <Nav.Link as={NavLink} to="/my-bookings">
              My Bookings
            </Nav.Link>
            <Nav.Link as={NavLink} to="/create-event">
              Create Event
            </Nav.Link>
          </Nav>

          <Nav className="align-items-center gap-2">
            <Nav.Link as={NavLink} to="/profile" className="text-truncate">
              👤 {user?.name ?? 'Profile'}
            </Nav.Link>
            <Button
              variant={theme === 'dark' ? 'outline-light' : 'outline-secondary'}
              size="sm"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
