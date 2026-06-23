import { useState, useMemo, useDeferredValue, useTransition, useId } from 'react'
import { useLoaderData } from 'react-router-dom'
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap'
import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '../api/events'
import EventCard from '../components/events/EventCard'

const CATEGORIES = ['All', 'Technology', 'Music', 'Sports', 'Arts']
const PRICE_OPTS = ['All', 'Free', 'Under $50', '$50+']

const isInDateRange = (dateStr, range) => {
  if (range === 'All') return true
  const now = new Date()
  const date = new Date(dateStr)
  if (range === 'Upcoming') return date >= now
  if (range === 'This Week') {
    const sun = new Date(now)
    sun.setDate(now.getDate() - now.getDay())
    const sat = new Date(sun)
    sat.setDate(sun.getDate() + 6)
    return date >= sun && date <= sat
  }
  if (range === 'This Month') {
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  }
  return true
}

const EventsListPage = () => {
  // Data loaded by the router loader before this page rendered.
  // We also wire it through useQuery using the loader data as the
  // initial value, so TanStack Query's caching/refetching takes over
  // immediately after the first paint.
  const { events: initialEvents } = useLoaderData()

  const { data: events = initialEvents } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
    initialData: initialEvents,
  })

  const searchId = useId()
  const categoryId = useId()
  const dateId = useId()
  const sortId = useId()

  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const isStale = search !== deferredSearch

  const [isPending, startTransition] = useTransition()

  const [category, setCategory] = useState('All')
  const [dateFilter, setDateFilter] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [sortBy, setSortBy] = useState('date')

  // Filter changes go through startTransition so the UI doesn't block
  // while large lists are recalculated — React keeps showing the old
  // list (dimmed via isPending) until the new one is ready.
  const handleCategoryChange = (value) => {
    startTransition(() => setCategory(value))
  }
  const handleDateChange = (value) => {
    startTransition(() => setDateFilter(value))
  }
  const handlePriceChange = (value) => {
    startTransition(() => setPriceFilter(value))
  }
  const handleSortChange = (value) => {
    startTransition(() => setSortBy(value))
  }

  const filtered = useMemo(() => {
    let result = [...events]

    if (deferredSearch.trim()) {
      result = result.filter((e) =>
        e.title.toLowerCase().includes(deferredSearch.toLowerCase())
      )
    }

    if (category !== 'All') {
      result = result.filter((e) => e.category === category)
    }

    result = result.filter((e) => isInDateRange(e.date, dateFilter))

    if (priceFilter === 'Free') {
      result = result.filter((e) => e.ticketTypes?.every((t) => t.price === 0))
    } else if (priceFilter === 'Under $50') {
      result = result.filter((e) => e.ticketTypes?.some((t) => t.price > 0 && t.price < 50))
    } else if (priceFilter === '$50+') {
      result = result.filter((e) => e.ticketTypes?.some((t) => t.price >= 50))
    }

    result.sort((a, b) => {
      if (sortBy === 'date') return new Date(a.date) - new Date(b.date)
      const aMin = Math.min(...(a.ticketTypes?.map((t) => t.price) || [0]))
      const bMin = Math.min(...(b.ticketTypes?.map((t) => t.price) || [0]))
      return sortBy === 'price-asc' ? aMin - bMin : bMin - aMin
    })

    return result
  }, [events, deferredSearch, category, dateFilter, priceFilter, sortBy])

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="fw-bold">
          Discover <span className="text-primary">extraordinary</span> events
        </h1>
        <p className="text-secondary">From tech conferences to live music — find your next experience.</p>
      </div>

      <Row className="g-2 mb-4 align-items-end">
        <Col md={4}>
          <Form.Label htmlFor={searchId} className="small fw-semibold">
            Search
          </Form.Label>
          <Form.Control
            id={searchId}
            type="text"
            placeholder="Search events by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        <Col md={2}>
          <Form.Label htmlFor={categoryId} className="small fw-semibold">
            Category
          </Form.Label>
          <Form.Select id={categoryId} value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Form.Select>
        </Col>

        <Col md={2}>
          <Form.Label htmlFor={dateId} className="small fw-semibold">
            Date
          </Form.Label>
          <Form.Select id={dateId} value={dateFilter} onChange={(e) => handleDateChange(e.target.value)}>
            {['All', 'Upcoming', 'This Week', 'This Month'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </Form.Select>
        </Col>

        <Col md={2}>
          <Form.Label className="small fw-semibold d-block">Price</Form.Label>
          <div className="btn-group" role="group">
            {PRICE_OPTS.map((p) => (
              <Button
                key={p}
                size="sm"
                variant={priceFilter === p ? 'primary' : 'outline-secondary'}
                onClick={() => handlePriceChange(p)}
              >
                {p}
              </Button>
            ))}
          </div>
        </Col>

        <Col md={2}>
          <Form.Label htmlFor={sortId} className="small fw-semibold">
            Sort by
          </Form.Label>
          <Form.Select id={sortId} value={sortBy} onChange={(e) => handleSortChange(e.target.value)}>
            <option value="date">Date</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </Form.Select>
        </Col>
      </Row>

      {(isStale || isPending) && (
        <div className="d-flex align-items-center gap-2 text-secondary small mb-3">
          <Spinner animation="border" size="sm" /> Updating results...
        </div>
      )}

      <div style={{ opacity: isPending ? 0.6 : 1, transition: 'opacity 0.2s' }}>
        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-4 mb-3">🔎</div>
            <h4>No events found</h4>
            <p className="text-secondary">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            <p className="text-secondary small">{filtered.length} event{filtered.length !== 1 ? 's' : ''} found</p>
            <Row xs={1} md={2} lg={3} className="g-4">
              {filtered.map((event) => (
                <Col key={event.id}>
                  <EventCard event={event} />
                </Col>
              ))}
            </Row>
          </>
        )}
      </div>
    </Container>
  )
}

export default EventsListPage
