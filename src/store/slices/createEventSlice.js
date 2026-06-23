import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { createEvent } from '../../api/events'

const DRAFT_KEY = 'gathersphere-event-draft'

const loadDraft = () => {
  try {
    const saved = localStorage.getItem(DRAFT_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

const blankTicketType = () => ({
  id: crypto.randomUUID(),
  name: '',
  price: 0,
  available: 0,
})

const initialState = loadDraft() || {
  step: 1,
  basicInfo: {
    title: '',
    description: '',
    category: 'Technology',
    image: '',
  },
  schedule: {
    date: '',
    time: '',
    location: '',
  },
  ticketTypes: [blankTicketType()],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  publishedEventId: null,
}

// createAsyncThunk handles the publish request through Redux's
// async lifecycle (pending / fulfilled / rejected).
export const publishEvent = createAsyncThunk(
  'createEvent/publishEvent',
  async (_, { getState }) => {
    const state = getState().createEvent
    const payload = {
      title: state.basicInfo.title,
      description: state.basicInfo.description,
      category: state.basicInfo.category,
      image: state.basicInfo.image || 'https://picsum.photos/800/400',
      date: state.schedule.date,
      time: state.schedule.time,
      location: state.schedule.location,
      organizerName: 'John Doe',
      ticketTypes: state.ticketTypes.map((t) => ({
        id: t.id,
        name: t.name,
        price: Number(t.price),
        available: Number(t.available),
      })),
      likes: 0,
      featured: false,
    }
    return createEvent(payload)
  }
)

const createEventSlice = createSlice({
  name: 'createEvent',
  initialState,
  reducers: {
    setBasicInfo: (state, action) => {
      state.basicInfo = { ...state.basicInfo, ...action.payload }
    },
    setSchedule: (state, action) => {
      state.schedule = { ...state.schedule, ...action.payload }
    },
    addTicketType: (state) => {
      state.ticketTypes.push(blankTicketType())
    },
    updateTicketType: (state, action) => {
      const { id, field, value } = action.payload
      const ticket = state.ticketTypes.find((t) => t.id === id)
      if (ticket) ticket[field] = value
    },
    removeTicketType: (state, action) => {
      state.ticketTypes = state.ticketTypes.filter((t) => t.id !== action.payload)
    },
    nextStep: (state) => {
      state.step = Math.min(3, state.step + 1)
    },
    prevStep: (state) => {
      state.step = Math.max(1, state.step - 1)
    },
    saveDraft: (state) => {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state))
    },
    resetWizard: () => {
      localStorage.removeItem(DRAFT_KEY)
      return {
        step: 1,
        basicInfo: { title: '', description: '', category: 'Technology', image: '' },
        schedule: { date: '', time: '', location: '' },
        ticketTypes: [blankTicketType()],
        status: 'idle',
        error: null,
        publishedEventId: null,
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(publishEvent.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(publishEvent.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.publishedEventId = action.payload.id
        localStorage.removeItem(DRAFT_KEY)
      })
      .addCase(publishEvent.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const {
  setBasicInfo,
  setSchedule,
  addTicketType,
  updateTicketType,
  removeTicketType,
  nextStep,
  prevStep,
  saveDraft,
  resetWizard,
} = createEventSlice.actions

export default createEventSlice.reducer
