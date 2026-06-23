import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchEvents, fetchEventById, toggleEventLike } from '../api/events'

export const useEventsQuery = () => {
  return useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })
}

export const useEventQuery = (id) => {
  return useQuery({
    queryKey: ['events', id],
    queryFn: () => fetchEventById(id),
    enabled: !!id,
  })
}

// Optimistic like toggle: the UI updates instantly, then the request
// fires in the background. On failure, the cache rolls back to the
// snapshot taken before the mutation started.
export const useToggleLike = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ eventId, nextLikes }) => toggleEventLike(eventId, nextLikes),

    onMutate: async ({ eventId, nextLikes }) => {
      await queryClient.cancelQueries({ queryKey: ['events'] })

      const previousEvents = queryClient.getQueryData(['events'])

      queryClient.setQueryData(['events'], (old) =>
        old?.map((ev) => (ev.id === eventId ? { ...ev, likes: nextLikes } : ev))
      )

      return { previousEvents }
    },

    onError: (_err, _vars, context) => {
      if (context?.previousEvents) {
        queryClient.setQueryData(['events'], context.previousEvents)
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}
