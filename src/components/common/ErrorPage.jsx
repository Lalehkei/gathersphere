import { useRouteError, useNavigate, isRouteErrorResponse } from 'react-router-dom'
import { Container, Button } from 'react-bootstrap'

const ErrorPage = () => {
  const error = useRouteError()
  const navigate = useNavigate()

  const status = isRouteErrorResponse(error) ? error.status : null
  const message = isRouteErrorResponse(error)
    ? error.statusText || error.data
    : error?.message || 'Something went wrong.'

  return (
    <Container className="text-center py-5">
      <div className="display-1 mb-3">{status === 404 ? '🧭' : '⚠️'}</div>
      <h1 className="fw-bold">{status === 404 ? 'Page Not Found' : 'Oops, an error occurred'}</h1>
      <p className="text-secondary mb-4">
        {status === 404
          ? "We couldn't find the page you were looking for."
          : message}
      </p>
      <div className="d-flex gap-2 justify-content-center">
        <Button variant="primary" onClick={() => navigate('/')}>
          Back to Events
        </Button>
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </div>
    </Container>
  )
}

export default ErrorPage
