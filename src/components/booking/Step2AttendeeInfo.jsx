import { useId } from 'react'
import { Form as RouterForm, useActionData, useNavigation } from 'react-router-dom'
import { Form, Button } from 'react-bootstrap'

const Step2AttendeeInfo = ({ event, bookingState, onBack }) => {
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  const nameId = useId()
  const emailId = useId()
  const phoneId = useId()

  const selectedTicket = event.ticketTypes.find((t) => t.id === bookingState.ticketTypeId)
  const errors = actionData?.errors || {}

  return (
    <div>
      <h4 className="fw-bold mb-3">Attendee Details</h4>

      {/* This is a React Router <Form> — submitting it triggers the
          route's action() function (bookingAction) instead of a normal
          page reload, and any returned validation errors come back
          through useActionData(). */}
      <RouterForm method="post">
        <input type="hidden" name="ticketType" value={selectedTicket?.name ?? ''} />
        <input type="hidden" name="quantity" value={bookingState.quantity} />
        <input type="hidden" name="price" value={selectedTicket?.price ?? 0} />
        <input type="hidden" name="eventTitle" value={event.title} />
        <input type="hidden" name="eventDate" value={event.date} />

        <Form.Group className="mb-3">
          <Form.Label htmlFor={nameId}>Full Name *</Form.Label>
          <Form.Control
            id={nameId}
            name="attendeeName"
            type="text"
            placeholder="Jane Doe"
            isInvalid={!!errors.attendeeName}
          />
          <Form.Control.Feedback type="invalid">{errors.attendeeName}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor={emailId}>Email Address *</Form.Label>
          <Form.Control
            id={emailId}
            name="attendeeEmail"
            type="email"
            placeholder="jane@example.com"
            isInvalid={!!errors.attendeeEmail}
          />
          <Form.Control.Feedback type="invalid">{errors.attendeeEmail}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label htmlFor={phoneId}>Phone Number *</Form.Label>
          <Form.Control
            id={phoneId}
            name="attendeePhone"
            type="tel"
            placeholder="+1 555 000 0000"
            isInvalid={!!errors.attendeePhone}
          />
          <Form.Control.Feedback type="invalid">{errors.attendeePhone}</Form.Control.Feedback>
        </Form.Group>

        <div className="d-flex justify-content-between mt-4">
          <Button variant="outline-secondary" type="button" onClick={onBack}>
            ← Back
          </Button>
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Confirming...' : 'Confirm Booking ✓'}
          </Button>
        </div>
      </RouterForm>
    </div>
  )
}

export default Step2AttendeeInfo
