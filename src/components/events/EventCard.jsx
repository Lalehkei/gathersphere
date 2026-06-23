import { memo } from 'react'
import { Card, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useToggleLike } from '../../hooks/useEventsQuery'

const CATEGORY_VARIANT = {
  Technology: 'primary',
  Music: 'purple',
  Sports: 'success',
  Arts: 'warning',
}

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

const getMinPrice = (ticketTypes) => {
  if (!ticketTypes?.length) return null
  return Math.min(...ticketTypes.map((t) => t.price))
}

const EventCard = ({ event }) => {
  const { mutate: toggleLike, isPending } = useToggleLike()

  const minPrice = getMinPrice(event.ticketTypes)
  const isFree = minPrice === 0
  const priceLabel = minPrice == null ? 'Free' : isFree ? 'Free' : `From $${minPrice}`
  const badgeVariant = CATEGORY_VARIANT[event.category] ?? 'secondary'

  const handleLike = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleLike({ eventId: event.id, nextLikes: event.likes + 1 })
  }

  return (
    <Card className="h-100 shadow-sm event-card">
      <Link to={`/events/${event.id}`} className="text-decoration-none text-reset">
        <div className="position-relative">
          <Card.Img variant="top" src={event.image} alt={event.title} style={{ height: 180, objectFit: 'cover' }} />
          <Badge bg={badgeVariant} className="position-absolute top-0 start-0 m-2">
            {event.category}
          </Badge>
          {event.featured && (
            <Badge bg="dark" className="position-absolute top-0 end-0 m-2">
              Featured
            </Badge>
          )}
        </div>
      </Link>

      <Card.Body className="d-flex flex-column">
        <Card.Title as={Link} to={`/events/${event.id}`} className="text-decoration-none text-reset fs-6 fw-bold">
          {event.title}
        </Card.Title>

        <div className="text-secondary small mb-2">
          📅 {formatDate(event.date)}
          <br />
          📍 {event.location}
        </div>

        <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
          <span className={`fw-bold ${isFree ? 'text-success' : ''}`}>{priceLabel}</span>

          <Button
            variant={isPending ? 'outline-danger' : 'outline-secondary'}
            size="sm"
            onClick={handleLike}
            disabled={isPending}
          >
            ❤️ {event.likes}
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default memo(EventCard)
