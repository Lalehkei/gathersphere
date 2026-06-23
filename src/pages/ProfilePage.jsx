import { useRouteLoaderData } from 'react-router-dom'
import { Container, Card, Form, Badge } from 'react-bootstrap'
import { useTheme } from '../context/ThemeContext'

const ProfilePage = () => {
  // The profile route's own loader registers its data under the route
  // id "profile" (see router.jsx), and this reads it back — the same
  // mechanism a *child* route would use to read a *parent* route's
  // loader data without re-fetching.
  const { user } = useRouteLoaderData('profile')
  const { theme, toggleTheme } = useTheme()

  return (
    <Container className="py-4" style={{ maxWidth: 560 }}>
      <h1 className="fw-bold mb-4">Profile & Preferences</h1>

      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title>{user.name}</Card.Title>
          <Card.Subtitle className="text-secondary mb-3">{user.email}</Card.Subtitle>

          <div className="mb-3">
            <span className="fw-semibold me-2">Favorite Events:</span>
            {user.favoriteEvents?.length ? (
              user.favoriteEvents.map((id) => (
                <Badge key={id} bg="secondary" className="me-1">#{id}</Badge>
              ))
            ) : (
              <span className="text-secondary">None yet</span>
            )}
          </div>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title>Preferences</Card.Title>
          <Form.Check
            type="switch"
            id="theme-switch"
            label={`Dark mode (${theme})`}
            checked={theme === 'dark'}
            onChange={toggleTheme}
          />
        </Card.Body>
      </Card>
    </Container>
  )
}

export default ProfilePage
