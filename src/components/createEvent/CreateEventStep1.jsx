import { useId } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Form, Button, Row, Col } from 'react-bootstrap'
import { setBasicInfo, nextStep, saveDraft } from '../../store/slices/createEventSlice'

const CATEGORIES = ['Technology', 'Music', 'Sports', 'Arts']

const CreateEventStep1 = () => {
  const dispatch = useDispatch()
  const basicInfo = useSelector((state) => state.createEvent.basicInfo)

  const titleId = useId()
  const descId = useId()
  const categoryId = useId()
  const imageId = useId()

  const isValid = basicInfo.title.trim() && basicInfo.description.trim()

  const handleNext = () => {
    dispatch(saveDraft())
    dispatch(nextStep())
  }

  return (
    <div>
      <h4 className="fw-bold mb-3">Basic Info</h4>

      <Form.Group className="mb-3">
        <Form.Label htmlFor={titleId}>Event Title *</Form.Label>
        <Form.Control
          id={titleId}
          value={basicInfo.title}
          onChange={(e) => dispatch(setBasicInfo({ title: e.target.value }))}
          placeholder="React Summit 2026"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label htmlFor={descId}>Description *</Form.Label>
        <Form.Control
          id={descId}
          as="textarea"
          rows={4}
          value={basicInfo.description}
          onChange={(e) => dispatch(setBasicInfo({ description: e.target.value }))}
          placeholder="Tell people what this event is about..."
        />
      </Form.Group>

      <Row className="g-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label htmlFor={categoryId}>Category</Form.Label>
            <Form.Select
              id={categoryId}
              value={basicInfo.category}
              onChange={(e) => dispatch(setBasicInfo({ category: e.target.value }))}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label htmlFor={imageId}>Image URL</Form.Label>
            <Form.Control
              id={imageId}
              value={basicInfo.image}
              onChange={(e) => dispatch(setBasicInfo({ image: e.target.value }))}
              placeholder="https://..."
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex justify-content-end mt-4">
        <Button variant="primary" onClick={handleNext} disabled={!isValid}>
          Continue →
        </Button>
      </div>
    </div>
  )
}

export default CreateEventStep1
