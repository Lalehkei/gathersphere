import { Spinner } from 'react-bootstrap'

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 gap-3">
      <Spinner animation="border" variant="primary" />
      <span className="text-secondary">{message}</span>
    </div>
  )
}

export default LoadingSpinner
