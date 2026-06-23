import { Suspense } from 'react'
import { useLoaderData, Await, Link } from 'react-router-dom'
import { Container, Row, Col, Badge, Card, Button, Spinner } from 'react-bootstrap'

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

const ReviewsSection = ({ reviewsPromise }) => (
  <Suspense fallback={<ReviewsSkeleton />}>
    <Await resolve={reviewsPromise} errorElement={<p className="text-danger small">Couldn't load reviews.</p>}>
      {(reviews) => (
        <div>
          <h5 className="fw-bold mb-3">Reviews</h5>
          {reviews.length === 0 ? (
            <p className="text-secondary">No reviews yet.</p>
          ) : (
            reviews.map((r) => (
              <Card key={r.id} className="mb-2">
                <Card.Body className="py-2">
                  <div className="d-flex justify-content-between">
                    <strong>{r.userName}</strong>
                    <span>{'⭐'.repeat(r.rating)}</span>
                  </div>
                  <p className="mb-0 text-secondary small">{r.comment}</p>
                </Card.Body>
              </Card>
            ))
          )}
        </div>
      )}
    </Await>
  </Suspense>
)

const RecommendationsSection = ({ recommendationsPromise }) => (
  <Suspense fallback={<RecommendationsSkeleton />}>
    <Await resolve={recommendationsPromise} errorElement={<p className="text-danger small">Couldn't load recommendations.</p>}>
      {(recs) => (
        <div>
          <h5 className="fw-bold mb-3">You might also like</h5>
          {recs.length === 0 ? (
            <p className="text-secondary">No recommendations available.</p>
          ) : (
            recs.map((r) => (
              <Link
                key={r.id}
                to={`/events/${r.relatedEventId}`}
                className="d-block text-decoration-none mb-2 p-2 border rounded text-reset"
              >
                {r.title} →
              </Link>
            ))
          )}
        </div>
      )}
    </Await>
  </Suspense>
)

const ReviewsSkeleton = () => (
  <div className="d-flex align-items-center gap-2 text-secondary">
    <Spinner animation="border" size="sm" /> Loading reviews...
  </div>
)

const RecommendationsSkeleton = () => (
  <div className="d-flex align-items-center gap-2 text-secondary">
    <Spinner animation="border" size="sm" /> Loading recommendations...
  </div>
)

const EventDetailPage = () => {
  // event resolved before render; reviews/recommendations are deferred
  // promises streamed in via <Await> so the page paints immediately.
  const { event, reviews, recommendations } = useLoaderData()

  const minPrice = event.ticketTypes ? Math.min(...event.ticketTypes.map((t) => t.price)) : 0

  return (
    <Container className="py-4">
      <Link to="/" className="text-decoration-none d-inline-block mb-3">
        ← Back to Events
      </Link>

      <Row className="g-4">
        <Col lg={8}>
          <img src={event.image} alt={event.title} className="w-100 rounded mb-3" style={{ maxHeight: 360, objectFit: 'cover' }} />

          <Badge bg="primary" className="mb-2">{event.category}</Badge>
          <h1 className="fw-bold">{event.title}</h1>

          <p className="text-secondary">{event.description}</p>

          <Row className="g-3 my-4">
            <Col sm={6}>
              <div className="p-3 bg-body-secondary rounded">
                <div className="small text-secondary text-uppercase">Date & Time</div>
                <div className="fw-semibold">{formatDate(event.date)}</div>
                <div>{event.time}</div>
              </div>
            </Col>
            <Col sm={6}>
              <div className="p-3 bg-body-secondary rounded">
                <div className="small text-secondary text-uppercase">Location</div>
                <div className="fw-semibold">{event.location}</div>
                <div>Organized by {event.organizerName}</div>
              </div>
            </Col>
          </Row>

          <hr />

          <ReviewsSection reviewsPromise={reviews} />

          <hr />

          <RecommendationsSection recommendationsPromise={recommendations} />
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm sticky-top" style={{ top: '90px' }}>
            <Card.Body>
              <Card.Title>Tickets</Card.Title>
              {event.ticketTypes?.map((t) => (
                <div key={t.id} className="d-flex justify-content-between border rounded p-2 mb-2">
                  <div>
                    <div className="fw-semibold">{t.name}</div>
                    <div className="small text-secondary">{t.available} remaining</div>
                  </div>
                  <div className="fw-bold text-primary">{t.price === 0 ? 'FREE' : `$${t.price}`}</div>
                </div>
              ))}
              {minPrice > 0 && (
                <p className="small text-secondary">Starting from ${minPrice} per ticket</p>
              )}
              <Button as={Link} to={`/book/${event.id}`} variant="primary" className="w-100 mt-2">
                Book Now
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default EventDetailPage
