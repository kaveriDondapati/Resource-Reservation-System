import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

export default function PublicShell() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  function signOut() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="public-shell">
      <header className="public-nav">
        <div className="public-nav-inner">
          <Link to="/" className="public-brand">
            <span className="brand-mark">R</span>
            <span><strong>ResourcePortal</strong><small>Resource reservations</small></span>
          </Link>
          <nav className="public-menu" aria-label="Public navigation">
            <NavLink to="/about">About</NavLink>
            <NavLink to="/all-resources">All Resources</NavLink>
            <NavLink to="/meeting-rooms">Meeting Rooms</NavLink>
            <NavLink to="/vehicles">Vehicles</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </nav>
          <div className="public-account">
            {session ? (
              <>
                <button type="button" className="public-signin" onClick={signOut}>Logout</button>
              </>
            ) : (
              <NavLink to="/login" className="public-signin">Sign In</NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="public-stage">
        <Outlet />
      </main>
    </div>
  )
}
