import { useId } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Form, Button, Row, Col, Card } from 'react-bootstrap'
import {
  setSchedule,
  addTicketType,
  updateTicketType,
  removeTicketType,
  nextStep,
  prevStep,
  saveDraft,
} from '../../store/slices/createEventSlice'

const CreateEventStep2 = () => {
  const dispatch = useDispatch()
  const schedule = useSelector((state) => state.createEvent.schedule)
  const ticketTypes = useSelector((state) => state.createEvent.ticketTypes)

  const dateId = useId()
  const timeId = useId()
  const locationId = useId()

  const isValid =
    schedule.date &&
    schedule.time &&
    schedule.location.trim() &&
    ticketTypes.every((t) => t.name.trim() && t.available > 0)

  const handleNext = () => {
    dispatch(saveDraft())
    dispatch(nextStep())
  }

  return (
    <div>
      <h4 className="fw-bold mb-3">Date, Time & Location</h4>

      <Row className="g-3 mb-4">
        <Col md={4}>
          <Form.Group>
            <Form.Label htmlFor={dateId}>Date *</Form.Label>
            <Form.Control
              id={dateId}
              type="date"
              value={schedule.date}
              onChange={(e) => dispatch(setSchedule({ date: e.target.value }))}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label htmlFor={timeId}>Time *</Form.Label>
            <Form.Control
              id={timeId}
              type="time"
              value={schedule.time}
              onChange={(e) => dispatch(setSchedule({ time: e.target.value }))}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label htmlFor={locationId}>Location *</Form.Label>
            <Form.Control
              id={locationId}
              value={schedule.location}
              onChange={(e) => dispatch(setSchedule({ location: e.target.value }))}
              placeholder="City, State"
            />
          </Form.Group>
        </Col>
      </Row>

      <h5 className="fw-bold mb-3">Ticket Types</h5>

      {ticketTypes.map((ticket, idx) => (
        <Card key={ticket.id} className="mb-2">
          <Card.Body>
            <Row className="g-2 align-items-end">
              <Col md={4}>
                <Form.Label className="small">Name</Form.Label>
                <Form.Control
                  value={ticket.name}
                  placeholder="General Admission"
                  onChange={(e) =>
                    dispatch(updateTicketType({ id: ticket.id, field: 'name', value: e.target.value }))
                  }
                />
              </Col>
              <Col md={3}>
                <Form.Label className="small">Price ($)</Form.Label>
                <Form.Control
                  type="number"
                  min={0}
                  value={ticket.price}
                  onChange={(e) =>
                    dispatch(updateTicketType({ id: ticket.id, field: 'price', value: e.target.value }))
                  }
                />
              </Col>
              <Col md={3}>
                <Form.Label className="small">Available</Form.Label>
                <Form.Control
                  type="number"
                  min={0}
                  value={ticket.available}
                  onChange={(e) =>
                    dispatch(updateTicketType({ id: ticket.id, field: 'available', value: e.target.value }))
                  }
                />
              </Col>
              <Col md={2}>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="w-100"
                  onClick={() => dispatch(removeTicketType(ticket.id))}
                  disabled={ticketTypes.length === 1}
                >
                  Remove
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      ))}

      <Button variant="outline-primary" size="sm" onClick={() => dispatch(addTicketType())}>
        + Add Ticket Type
      </Button>

      <div className="d-flex justify-content-between mt-4">
        <Button variant="outline-secondary" onClick={() => dispatch(prevStep())}>
          ← Back
        </Button>
        <Button variant="primary" onClick={handleNext} disabled={!isValid}>
          Continue →
        </Button>
      </div>
    </div>
  )
}

export default CreateEventStep2
