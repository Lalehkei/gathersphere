import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Badge, Alert, Spinner } from 'react-bootstrap'
import { publishEvent, prevStep, resetWizard } from '../../store/slices/createEventSlice'

const CreateEventStep3 = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { basicInfo, schedule, ticketTypes, status, error, publishedEventId } = useSelector(
    (state) => state.createEvent
  )

  const isLoading = status === 'loading'
  const hasSucceeded = status === 'succeeded'

  const handlePublish = () => {
    dispatch(publishEvent())
  }

  const handleViewEvent = () => {
    dispatch(resetWizard())
    navigate(`/events/${publishedEventId}`)
  }

  return (
    <div>
      <h4 className="fw-bold mb-3">Preview & Publish</h4>

      {hasSucceeded ? (
        <Alert variant="success">
          🎉 Your event has been published!
          <div className="mt-2">
            <Button size="sm" variant="success" onClick={handleViewEvent}>
              View Event
            </Button>
          </div>
        </Alert>
      ) : (
        <>
          {error && <Alert variant="danger">Failed to publish: {error}</Alert>}

          <Card className="mb-4">
            {basicInfo.image && (
              <Card.Img variant="top" src={basicInfo.image} style={{ height: 200, objectFit: 'cover' }} />
            )}
            <Card.Body>
              <Badge bg="primary" className="mb-2">{basicInfo.category}</Badge>
              <Card.Title>{basicInfo.title || 'Untitled Event'}</Card.Title>
              <Card.Text className="text-secondary">{basicInfo.description}</Card.Text>

              <div className="d-flex gap-4 small text-secondary mb-3">
                <span>📅 {schedule.date} {schedule.time}</span>
                <span>📍 {schedule.location}</span>
              </div>

              <h6 className="fw-bold">Ticket Types</h6>
              {ticketTypes.map((t) => (
                <div key={t.id} className="d-flex justify-content-between border rounded p-2 mb-1">
                  <span>{t.name || 'Unnamed ticket'}</span>
                  <span>
                    {Number(t.price) === 0 ? 'Free' : `$${t.price}`} · {t.available} available
                  </span>
                </div>
              ))}
            </Card.Body>
          </Card>

          <div className="d-flex justify-content-between">
            <Button variant="outline-secondary" onClick={() => dispatch(prevStep())} disabled={isLoading}>
              ← Back
            </Button>
            <Button variant="primary" onClick={handlePublish} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Publishing...
                </>
              ) : (
                'Publish Event ✓'
              )}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export default CreateEventStep3
