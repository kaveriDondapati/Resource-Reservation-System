import { Link } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import AssetSidebar from '../components/AssetSidebar.jsx'

export default function DashboardPage() {
  const { session } = useAuth()
  const welcomeTitle = session ? `Welcome, ${session.username}` : 'Welcome to ResourcePortal'
  return (
    <section className="dashboard">
      <div className="dashboard-grid">
        <AssetSidebar activeCategory="DASHBOARD" />
        <main className="dashboard-main dashboard-welcome">
          <header className="dashboard-head">
            <div>
              <p className="eyebrow">Reservation dashboard</p>
              <h1 className="dashboard-welcome-title">{welcomeTitle}</h1>
              <p className="lede">Manage resource bookings, browse the resource catalog, and review your reservations from one professional workspace.</p>
            </div>
          </header>
          <section className="welcome-panel">
            <p className="eyebrow">Get started</p>
            <h2>Resource Booking Portal</h2>
            <p>Use the sidebar to browse resources or start a reservation. Your booking history remains available under My Bookings.</p>
            <div className="welcome-actions">
              <Link to="/book-resource" className="button">Book a Resource</Link>
              <Link to="/all-resources" className="ghost">Browse All Resources</Link>
              <Link to="/bookings" className="ghost">My Bookings</Link>
            </div>
          </section>
        </main>
      </div>
    </section>
  )
}
