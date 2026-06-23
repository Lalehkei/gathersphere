import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchBookings, createBooking, cancelBooking } from '../api/bookings'

export const useBookingsQuery = (userId = 'user1') => {
  return useQuery({
    queryKey: ['bookings', userId],
    queryFn: () => fetchBookings(userId),
    staleTime: 1000 * 30, // 30s — bookings change more often than events
    gcTime: 1000 * 60 * 10,
  })
}

// Conditional query: only fetch when a status filter is selected,
// derived client-side from the main bookings query but demonstrates
// the `enabled` pattern requested by the spec.
export const useFilteredBookingsQuery = (userId, statusFilter) => {
  return useQuery({
    queryKey: ['bookings', userId, statusFilter],
    queryFn: () => fetchBookings(userId),
    enabled: !!statusFilter,
    select: (bookings) => {
      const now = new Date()
      if (statusFilter === 'upcoming') {
        return bookings.filter(
          (b) => b.status === 'confirmed' && new Date(b.eventDate) >= now
        )
      }
      if (statusFilter === 'past') {
        return bookings.filter(
          (b) => b.status === 'confirmed' && new Date(b.eventDate) < now
        )
      }
      if (statusFilter === 'cancelled') {
        return bookings.filter((b) => b.status === 'cancelled')
      }
      return bookings
    },
  })
}

export const useCreateBookingMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

// Optimistic cancellation with rollback on failure.
export const useCancelBookingMutation = (userId = 'user1') => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bookingId) => cancelBooking(bookingId),

    onMutate: async (bookingId) => {
      await queryClient.cancelQueries({ queryKey: ['bookings', userId] })

      const previousBookings = queryClient.getQueryData(['bookings', userId])

      queryClient.setQueryData(['bookings', userId], (old) =>
        old?.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
      )

      return { previousBookings }
    },

    onError: (_err, _bookingId, context) => {
      if (context?.previousBookings) {
        queryClient.setQueryData(['bookings', userId], context.previousBookings)
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings', userId] })
    },
  })
}
