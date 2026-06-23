import { redirect } from 'react-router-dom'
import { createBooking } from '../api/bookings'

// Action for the booking form on /book/:eventId.
// Demonstrates a form action: reads FormData submitted by a <Form>,
// builds the booking payload, and redirects to /my-bookings on success.
export const bookingAction = async ({ request, params }) => {
  const formData = await request.formData()

  const ticketType = formData.get('ticketType')
  const quantity = Number(formData.get('quantity'))
  const price = Number(formData.get('price'))
  const eventTitle = formData.get('eventTitle')
  const eventDate = formData.get('eventDate')

  const attendeeName = formData.get('attendeeName')
  const attendeeEmail = formData.get('attendeeEmail')
  const attendeePhone = formData.get('attendeePhone')

  const errors = {}
  if (!attendeeName?.trim()) errors.attendeeName = 'Name is required'
  if (!attendeeEmail?.trim()) errors.attendeeEmail = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(attendeeEmail)) {
    errors.attendeeEmail = 'Enter a valid email address'
  }
  if (!attendeePhone?.trim()) errors.attendeePhone = 'Phone number is required'

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  const referenceNumber = 'BK' + Math.random().toString(36).toUpperCase().slice(2, 8)

  const booking = await createBooking({
    userId: 'user1',
    eventId: params.eventId,
    eventTitle,
    eventDate,
    tickets: [{ type: ticketType, quantity, price }],
    attendees: [{ name: attendeeName, email: attendeeEmail, phone: attendeePhone }],
    totalAmount: quantity * price,
    status: 'confirmed',
    bookingDate: new Date().toISOString(),
    referenceNumber,
  })

  return redirect(`/my-bookings?confirmed=${booking.referenceNumber}`)
}
