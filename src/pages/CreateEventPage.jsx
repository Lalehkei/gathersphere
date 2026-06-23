import { useSelector } from 'react-redux'
import { Container, ProgressBar } from 'react-bootstrap'
import CreateEventStep1 from '../components/createEvent/CreateEventStep1'
import CreateEventStep2 from '../components/createEvent/CreateEventStep2'
import CreateEventStep3 from '../components/createEvent/CreateEventStep3'

const STEP_LABELS = ['Basic Info', 'Schedule & Tickets', 'Preview & Publish']

const CreateEventPage = () => {
  const step = useSelector((state) => state.createEvent.step)

  return (
    <Container className="py-4" style={{ maxWidth: 720 }}>
      <h1 className="fw-bold mb-1">Create Event</h1>
      <p className="text-secondary mb-4">Your progress is saved automatically as a draft.</p>

      <ProgressBar now={(step / 3) * 100} variant="primary" className="mb-2" />
      <div className="d-flex justify-content-between small text-secondary mb-4">
        {STEP_LABELS.map((label, idx) => (
          <span key={label} className={step === idx + 1 ? 'fw-bold text-primary' : ''}>
            {idx + 1}. {label}
          </span>
        ))}
      </div>

      {step === 1 && <CreateEventStep1 />}
      {step === 2 && <CreateEventStep2 />}
      {step === 3 && <CreateEventStep3 />}
    </Container>
  )
}

export default CreateEventPage
