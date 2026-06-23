# GatherSphere — Event Management Platform (Project 2)

A React event management app built with React Router data APIs, TanStack Query, Redux Toolkit, and modern concurrent-rendering hooks.

## Tech Stack

- React 18 + Vite
- react-router-dom v6 (loaders, actions, defer, errorElement)
- @tanstack/react-query (server state, caching, optimistic updates)
- @reduxjs/toolkit + react-redux (Create Event wizard state)
- react-bootstrap + Bootstrap 5 (UI components)
- json-server (mock backend)

## Getting Started

### Prerequisites
- Node.js installed
- npm installed

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/gathersphere.git
cd gathersphere
npm install
```

### Running the App

You need **two terminals** running at the same time.

**Terminal 1 — start the mock API:**
```bash
npm run server
```
This runs `json-server --watch db.json --port 3001`.

**Terminal 2 — start the React app:**
```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

> Verify the API is up first by visiting `http://localhost:3001/events` — you should see a JSON array.

## Routes

| Path | Page | Loader | Action |
|---|---|---|---|
| `/` | Events listing | `eventsListLoader` | — |
| `/events/:id` | Event details | `eventDetailLoader` (uses `defer`) | — |
| `/book/:eventId` | Booking flow | `bookingLoader` | `bookingAction` |
| `/my-bookings` | User bookings | `myBookingsLoader` | — |
| `/create-event` | Create event wizard | — (Redux-managed) | — |
| `/profile` | User preferences | `profileLoader` | — |
| `*` | 404 / error page | — | — |

## Feature → Concept Mapping

| Feature | Where | Concept |
|---|---|---|
| Non-blocking search | `EventsListPage` | `useDeferredValue` |
| Non-blocking filters/sort | `EventsListPage` | `useTransition` |
| Like button | `EventCard` + `useEventsQuery` | TanStack Query mutation, optimistic update + rollback |
| Event details | `EventDetailPage` | router `loader` + `defer` + `<Await>` + `<Suspense>` |
| Booking step state | `useBookingReducer` | `useReducer` |
| Attendee form | `Step2AttendeeInfo` | React Router `<Form>` + route `action` + `useActionData` |
| Cancel booking | `MyBookingsPage` | `useOptimistic` + TanStack Query mutation rollback |
| Bookings fetch | `useBookingsQuery` | TanStack Query, `staleTime`/`gcTime`, conditional `enabled` query |
| Create Event wizard | `store/slices/createEventSlice.js` | Redux Toolkit `createSlice` + `createAsyncThunk` |
| Draft persistence | `createEventSlice.js` | `localStorage` |
| Theme toggle | `ThemeContext` | Context API + `localStorage` |
| Simulated login | `AuthContext` | Context API |
| Form accessibility | Forms across booking/create-event | `useId` |
| Parent route data | `ProfilePage` | `useRouteLoaderData` |
| Navigation loading bar | `RootLayout` | `useNavigation` |
| Error handling | every route | `errorElement` + `useRouteError` |
| 404 page | catch-all route | same `ErrorPage` component |

## State Management Strategy

| State Type | Tool | Example |
|---|---|---|
| Server state | TanStack Query | Events, Bookings |
| Complex form | Redux Toolkit | Event creation wizard |
| Global UI | Context | Theme, Auth |
| Local UI | useState / useReducer | Filters, booking steps |

## API Endpoints (json-server)

```
GET    /events
GET    /events/:id
POST   /events
GET    /bookings?userId=user1
POST   /bookings
PATCH  /bookings/:id
GET    /users/:id
PATCH  /users/:id
GET    /reviews?eventId=:id
GET    /recommendations?eventId=:id
```

## Notes

- The "slow" reviews/recommendations endpoints add artificial delay (1.2s–1.6s) to demonstrate `defer`/`Suspense` streaming on the event details page.
- `useOptimistic` is used on the My Bookings cancel flow; TanStack Query's own `onMutate`/`onError` rollback runs in parallel as the source of truth once the network request settles.
- The Create Event draft is saved to `localStorage` on every step transition and cleared once published.
