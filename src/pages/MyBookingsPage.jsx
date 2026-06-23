import { useState, useOptimistic } from 'react'
import { Container, Tabs, Tab, Card, Badge, Button, Modal, Spinner, Alert } from 'react-bootstrap'
import { useLoaderData } from 'react-router-dom'
import { useBookingsQuery, useCancelBookingMutation } from '../hooks/useBookingsQuery'

const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const MyBookingsPage = () => {
  const { bookings: initialBookings } = useLoaderData()

  const { data: bookings = initialBookings, isLoading, isError, error } = useBookingsQuery('user1')
  const { mutate: cancelBookingMutation } = useCancelBookingMutation('user1')

  // useOptimistic gives instant visual feedback the moment "Cancel" is
  // clicked, independent of the TanStack Query cache update (which also
  // happens, via onMutate). The optimistic list is what's rendered;
  // once the real `bookings` data settles, optimistic state and server
  // state converge automatically.
  const [optimisticBookings, setOptimisticCancel] = useOptimistic(
    bookings,
    (currentBookings, cancelledId) =>
      currentBookings.map((b) => (b.id === cancelledId ? { ...b, status: 'cancelled' } : b))
  )

  const [tab, setTab] = useState('upcoming')
  const [cancelTarget, setCancelTarget] = useState(null)

  const now = new Date()
  const filtered = optimisticBookings.filter((b) => {
    if (tab === 'upcoming') return b.status === 'confirmed' && new Date(b.eventDate) >= now
    if (tab === 'past') return b.status === 'confirmed' && new Date(b.eventDate) < now
    if (tab === 'cancelled') return b.status === 'cancelled'
    return true
  })

  const handleConfirmCancel = () => {
    const id = cancelTarget.id
    setOptimisticCancel(id)
    cancelBookingMutation(id)
    setCancelTarget(null)
  }

  if (isLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
      </Container>
    )
  }

  if (isError) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Failed to load bookings: {error.message}</Alert>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <h1 className="fw-bold">My Bookings</h1>
      <p className="text-secondary mb-4">Manage your upcoming, past, and cancelled bookings.</p>

      <Tabs activeKey={tab} onSelect={(k) => setTab(k)} className="mb-3">
        <Tab eventKey="upcoming" title="Upcoming" />
        <Tab eventKey="past" title="Past" />
        <Tab eventKey="cancelled" title="Cancelled" />
      </Tabs>

      {filtered.length === 0 ? (
        <div className="text-center py-5">
          <div className="display-4 mb-3">🎟</div>
          <h5>No {tab} bookings</h5>
        </div>
      ) : (
        filtered.map((b) => {
          const isUpcoming = b.status === 'confirmed' && new Date(b.eventDate) >= now
          const totalTickets = b.tickets.reduce((s, t) => s + t.quantity, 0)

          return (
            <Card key={b.id} className="mb-3 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="mb-0">{b.eventTitle}</Card.Title>
                  <Badge bg={b.status === 'confirmed' ? 'success' : 'secondary'}>{b.status}</Badge>
                </div>

                <div className="d-flex gap-4 text-secondary small mb-3">
                  <span>📅 {fmtDate(b.eventDate)}</span>
                  <span>🎫 {totalTickets} ticket{totalTickets !== 1 ? 's' : ''}</span>
                  <span className="text-primary fw-semibold">
                    {b.totalAmount === 0 ? 'Free' : `$${b.totalAmount}`}
                  </span>
                </div>

                <div className="d-flex justify-content-between align-items-center border-top pt-2">
                  <small className="text-secondary font-monospace">Ref: {b.referenceNumber}</small>
                  {isUpcoming && (
                    <Button variant="outline-danger" size="sm" onClick={() => setCancelTarget(b)}>
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          )
        })
      )}

      <Modal show={!!cancelTarget} onHide={() => setCancelTarget(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Cancel this booking?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to cancel <strong>{cancelTarget?.eventTitle}</strong>? This cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setCancelTarget(null)}>
            Keep Booking
          </Button>
          <Button variant="danger" onClick={handleConfirmCancel}>
            Yes, Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default MyBookingsPage
