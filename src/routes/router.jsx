import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../components/common/RootLayout'
import ErrorPage from '../components/common/ErrorPage'
import EventsListPage from '../pages/EventsListPage'
import EventDetailPage from '../pages/EventDetailPage'
import BookingFlowPage from '../pages/BookingFlowPage'
import MyBookingsPage from '../pages/MyBookingsPage'
import CreateEventPage from '../pages/CreateEventPage'
import ProfilePage from '../pages/ProfilePage'
import {
  eventsListLoader,
  eventDetailLoader,
  bookingLoader,
  myBookingsLoader,
  profileLoader,
} from './loaders'
import { bookingAction } from './actions'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: eventsListLoader,
        element: <EventsListPage />,
        errorElement: <ErrorPage />,
      },
      {
        path: 'events/:id',
        loader: eventDetailLoader,
        element: <EventDetailPage />,
        errorElement: <ErrorPage />,
      },
      {
        path: 'book/:eventId',
        loader: bookingLoader,
        action: bookingAction,
        element: <BookingFlowPage />,
        errorElement: <ErrorPage />,
      },
      {
        path: 'my-bookings',
        loader: myBookingsLoader,
        element: <MyBookingsPage />,
        errorElement: <ErrorPage />,
      },
      {
        path: 'create-event',
        element: <CreateEventPage />,
        errorElement: <ErrorPage />,
      },
      {
        id: 'profile',
        path: 'profile',
        loader: profileLoader,
        element: <ProfilePage />,
        errorElement: <ErrorPage />,
      },
      {
        path: '*',
        element: <ErrorPage />,
      },
    ],
  },
])
