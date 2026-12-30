import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

export default function Shell() {
  const { session, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const hideTopbar = location.pathname === '/bookings'

  function signOut() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className={hideTopbar ? 'shell bookings-shell' : 'shell'}>
      {!hideTopbar && <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/dashboard" className="brand">
            <span className="brand-mark">R</span>
            <span>
              <strong>Reserve</strong>
              <small>Shared spaces & equipment</small>
            </span>
          </NavLink>
          <nav className="top-nav" aria-label="Main navigation">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/all-resources">All Resources</NavLink>
            {session && <NavLink to="/bookings">My bookings</NavLink>}
            {isAdmin && <NavLink to="/admin/resources">Resources</NavLink>}
            {isAdmin && <NavLink to="/admin/reservations">All bookings</NavLink>}
          </nav>
          <div className="account">
          {session ? (
            <>
              <p className="account-name">
                <strong>{session.username}</strong>
                <span>{session.role === 'ADMIN' ? 'Admin' : 'Member'}</span>
              </p>
              <button type="button" className="account-button" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <NavLink to="/login" className="account-button">Sign in</NavLink>
          )}
          </div>
        </div>
      </header>}
      <main className="stage">
        <Outlet />
      </main>
    </div>
  )
}
