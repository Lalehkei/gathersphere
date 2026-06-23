import { API_BASE } from './config'

export const fetchEvents = async () => {
  const res = await fetch(`${API_BASE}/events`)
  if (!res.ok) throw new Error('Failed to fetch events')
  return res.json()
}

export const fetchEventById = async (id) => {
  const res = await fetch(`${API_BASE}/events/${id}`)
  if (!res.ok) throw new Error('Event not found')
  return res.json()
}

// "Slow" data used to demonstrate defer() — reviews and recommendations
// are deliberately delayed to simulate a slower endpoint.
export const fetchEventReviews = async (eventId) => {
  await new Promise((resolve) => setTimeout(resolve, 1200))
  const res = await fetch(`${API_BASE}/reviews?eventId=${eventId}`)
  if (!res.ok) throw new Error('Failed to fetch reviews')
  return res.json()
}

export const fetchEventRecommendations = async (eventId) => {
  await new Promise((resolve) => setTimeout(resolve, 1600))
  const res = await fetch(`${API_BASE}/recommendations?eventId=${eventId}`)
  if (!res.ok) throw new Error('Failed to fetch recommendations')
  return res.json()
}

export const createEvent = async (eventData) => {
  const res = await fetch(`${API_BASE}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  })
  if (!res.ok) throw new Error('Failed to create event')
  return res.json()
}

export const toggleEventLike = async (eventId, likes) => {
  const res = await fetch(`${API_BASE}/events/${eventId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ likes }),
  })
  if (!res.ok) throw new Error('Failed to update like')
  return res.json()
}
