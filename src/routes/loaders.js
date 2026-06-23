import { defer } from 'react-router-dom'
import { fetchEvents, fetchEventById, fetchEventReviews, fetchEventRecommendations } from '../api/events'
import { fetchBookings } from '../api/bookings'
import { fetchUser } from '../api/users'

// /  → events listing loader
export const eventsListLoader = async () => {
  const events = await fetchEvents()
  return { events }
}

// /events/:id → event details loader.
// The core event record is awaited (needed to render the page at all),
// while reviews/recommendations are deferred so the page can paint
// immediately and stream in the slower data via <Suspense>.
export const eventDetailLoader = async ({ params }) => {
  const event = await fetchEventById(params.id)

  return defer({
    event,
    reviews: fetchEventReviews(params.id),
    recommendations: fetchEventRecommendations(params.id),
  })
}

// /book/:eventId → booking flow loader
export const bookingLoader = async ({ params }) => {
  const event = await fetchEventById(params.eventId)
  return { event }
}

// /my-bookings → user bookings loader
export const myBookingsLoader = async () => {
  const bookings = await fetchBookings('user1')
  return { bookings }
}

// /profile → loader for the parent route data demo.
// Returns the user record; child routes can read it via useRouteLoaderData.
export const profileLoader = async () => {
  const user = await fetchUser('user1')
  return { user }
}
