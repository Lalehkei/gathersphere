import { Outlet, useNavigation } from 'react-router-dom'
import { ProgressBar } from 'react-bootstrap'
import AppNavbar from './AppNavbar'

const RootLayout = () => {
  const navigation = useNavigation()
  const isNavigating = navigation.state === 'loading'

  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />

      {isNavigating && (
        <ProgressBar
          animated
          now={100}
          striped
          variant="info"
          style={{ height: '3px', borderRadius: 0 }}
        />
      )}

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="text-center py-4 text-secondary border-top mt-5">
        <small>GatherSphere &copy; 2026 — built for learning purposes</small>
      </footer>
    </div>
  )
}

export default RootLayout
