import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'
import { Container, ProgressBar as BsProgressBar, Alert } from 'react-bootstrap'
import { useBookingReducer } from '../hooks/useBookingReducer'
import Step1SelectTickets from '../components/booking/Step1SelectTickets'
import Step2AttendeeInfo from '../components/booking/Step2AttendeeInfo'

const STEP_LABELS = ['Select Tickets', 'Attendee Details', 'Confirmation']

const BookingFlowPage = () => {
  const { event } = useLoaderData()
  const { state, selectTicket, setQuantity, nextStep, prevStep } = useBookingReducer()
  const [searchParams] = useSearchParams()
  const confirmedRef = searchParams.get('confirmed')

  // useOptimistic isn't used here directly (this page never reaches a
  // "submitted but unconfirmed" state — the action() redirect handles
  // that), but the confirmation banner mirrors the same idea: showing
  // instant positive feedback the moment the redirect lands, before any
  // further data has been re-fetched.
  const [showBanner, setShowBanner] = useState(!!confirmedRef)

  return (
    <Container className="py-4" style={{ maxWidth: 640 }}>
      {showBanner && confirmedRef && (
        <Alert variant="success" dismissible onClose={() => setShowBanner(false)}>
          🎉 Booking confirmed! Reference: <strong>{confirmedRef}</strong>
        </Alert>
      )}

      <div className="mb-4">
        <BsProgressBar now={(state.step / 3) * 100} variant="primary" className="mb-2" />
        <div className="d-flex justify-content-between small text-secondary">
          {STEP_LABELS.map((label, idx) => (
            <span key={label} className={state.step === idx + 1 ? 'fw-bold text-primary' : ''}>
              {idx + 1}. {label}
            </span>
          ))}
        </div>
      </div>

      <h5 className="text-secondary mb-4">{event.title}</h5>

      {state.step === 1 && (
        <Step1SelectTickets
          event={event}
          bookingState={state}
          selectTicket={selectTicket}
          setQuantity={setQuantity}
          onNext={nextStep}
        />
      )}

      {state.step === 2 && (
        <Step2AttendeeInfo event={event} bookingState={state} onBack={prevStep} />
      )}
    </Container>
  )
}

export default BookingFlowPage
