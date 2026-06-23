import { useReducer } from 'react'

const initialState = {
  step: 1,
  ticketTypeId: null,
  quantity: 1,
}

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SELECT_TICKET':
      return { ...state, ticketTypeId: action.ticketTypeId }
    case 'SET_QUANTITY':
      return { ...state, quantity: action.quantity }
    case 'NEXT_STEP':
      return { ...state, step: Math.min(3, state.step + 1) }
    case 'PREV_STEP':
      return { ...state, step: Math.max(1, state.step - 1) }
    default:
      return state
  }
}

export const useBookingReducer = () => {
  const [state, dispatch] = useReducer(bookingReducer, initialState)

  return {
    state,
    selectTicket: (ticketTypeId) => dispatch({ type: 'SELECT_TICKET', ticketTypeId }),
    setQuantity: (quantity) => dispatch({ type: 'SET_QUANTITY', quantity }),
    nextStep: () => dispatch({ type: 'NEXT_STEP' }),
    prevStep: () => dispatch({ type: 'PREV_STEP' }),
  }
}
