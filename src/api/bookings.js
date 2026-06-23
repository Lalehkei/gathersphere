import { API_BASE } from './config'

export const fetchBookings = async (userId = 'user1') => {
  const res = await fetch(`${API_BASE}/bookings?userId=${userId}`)
  if (!res.ok) throw new Error('Failed to fetch bookings')
  return res.json()
}

export const createBooking = async (bookingData) => {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData),
  })
  if (!res.ok) throw new Error('Failed to create booking')
  return res.json()
}

export const cancelBooking = async (bookingId) => {
  const res = await fetch(`${API_BASE}/bookings/${bookingId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'cancelled' }),
  })
  if (!res.ok) throw new Error('Failed to cancel booking')
  return res.json()
}
