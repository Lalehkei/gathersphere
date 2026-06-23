import { Form, Button, Card } from 'react-bootstrap'

const Step1SelectTickets = ({ event, bookingState, selectTicket, setQuantity, onNext }) => {
  const { ticketTypeId, quantity } = bookingState

  const selectedTicket = event.ticketTypes.find((t) => t.id === ticketTypeId)
  const total = selectedTicket ? selectedTicket.price * quantity : 0

  return (
    <div>
      <h4 className="fw-bold mb-3">Select Tickets</h4>

      {event.ticketTypes.map((ticket) => (
        <Card
          key={ticket.id}
          className={`mb-2 ${ticketTypeId === ticket.id ? 'border-primary' : ''}`}
          role="button"
          onClick={() => selectTicket(ticket.id)}
        >
          <Card.Body className="d-flex justify-content-between align-items-center">
            <Form.Check
              type="radio"
              id={`ticket-${ticket.id}`}
              name="ticketTypeChoice"
              checked={ticketTypeId === ticket.id}
              onChange={() => selectTicket(ticket.id)}
              label={
                <>
                  <div className="fw-semibold">{ticket.name}</div>
                  <div className="small text-secondary">{ticket.available} available</div>
                </>
              }
            />
            <div className="fw-bold text-primary">{ticket.price === 0 ? 'FREE' : `$${ticket.price}`}</div>
          </Card.Body>
        </Card>
      ))}

      {selectedTicket && (
        <div className="mt-3">
          <Form.Label>Quantity</Form.Label>
          <div className="d-flex align-items-center gap-2" style={{ maxWidth: 160 }}>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              −
            </Button>
            <Form.Control className="text-center" value={quantity} readOnly />
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => setQuantity(Math.min(selectedTicket.available, quantity + 1))}
              disabled={quantity >= selectedTicket.available}
            >
              +
            </Button>
          </div>

          <div className="bg-body-secondary rounded p-3 mt-3">
            <div className="d-flex justify-content-between">
              <span>{selectedTicket.name} × {quantity}</span>
              <span>{selectedTicket.price === 0 ? 'Free' : `$${selectedTicket.price * quantity}`}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total</span>
              <span>{total === 0 ? 'Free' : `$${total}`}</span>
            </div>
          </div>
        </div>
      )}

      <div className="d-flex justify-content-end mt-4">
        <Button variant="primary" onClick={onNext} disabled={!ticketTypeId}>
          Continue →
        </Button>
      </div>
    </div>
  )
}

export default Step1SelectTickets
