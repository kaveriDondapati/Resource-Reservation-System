import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

export default function AssetSidebar({ activeCategory = '' }) {
  const { session, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const categoryClass = (category) => activeCategory === category ? 'category-link active' : 'category-link'
  const closeDrawer = () => setOpen(false)

  function signOut() {
    logout()
    navigate('/', { replace: true })
  }

  function Icon({ name }) {
    const paths = {
      dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
      calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
      grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
      meeting: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 9h8M8 13h5"/></>,
      laptop: <><rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/></>,
      equipment: <><rect x="3" y="8" width="18" height="11" rx="2"/><path d="M8 8V5h8v3M8 13h8"/></>,
      desk: <><path d="M3 10h18M5 10v9M19 10v9M8 10V6h8v4"/></>,
      vehicle: <><path d="M3 16h18l-2-6H5zM7 10l2-4h6l2 4M6 16v3M18 16v3"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></>,
      bookings: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6"/></>
    }
    return <svg className="sidebar-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
  }

  return (
    <>
    <button type="button" className="mobile-menu-toggle" aria-label="Open navigation menu" aria-expanded={open} onClick={() => setOpen(true)}>
      <span></span><span></span><span></span>
    </button>
    {open && <button type="button" className="drawer-overlay" aria-label="Close navigation menu" onClick={() => setOpen(false)} />}
    <aside className={open ? 'dashboard-left asset-sidebar open' : 'dashboard-left asset-sidebar'}>
      <Link to="/dashboard" onClick={closeDrawer} className="dashboard-brand">
        <span className="brand-mark">R</span>
        <span><strong>ResourcePortal</strong><small>Resource reservations</small></span>
      </Link>
      <div className="side-panel dashboard-category-nav">
        <NavLink to="/dashboard" onClick={closeDrawer} className={() => categoryClass('DASHBOARD')}><Icon name="dashboard"/>Dashboard</NavLink>
        <NavLink to="/book-resource" onClick={closeDrawer} className={() => categoryClass('BOOK')}><Icon name="calendar"/>Book a Resource</NavLink>
        <NavLink to="/all-resources" onClick={closeDrawer} className={() => categoryClass('ALL')}><Icon name="grid"/>All Resources</NavLink>
        <NavLink to="/meeting-rooms" onClick={closeDrawer} className={() => categoryClass('MEETING_ROOM')}><Icon name="meeting"/>Meeting Rooms</NavLink>
        <NavLink to="/laptops" onClick={closeDrawer} className={() => categoryClass('LAPTOP')}><Icon name="laptop"/>Laptops</NavLink>
        <NavLink to="/equipment" onClick={closeDrawer} className={() => categoryClass('EQUIPMENT')}><Icon name="equipment"/>Equipment</NavLink>
        <NavLink to="/desks" onClick={closeDrawer} className={() => categoryClass('DESK')}><Icon name="desk"/>Desks</NavLink>
        <NavLink to="/vehicles" onClick={closeDrawer} className={() => categoryClass('VEHICLE')}><Icon name="vehicle"/>Vehicles</NavLink>
        <NavLink to={session ? '/bookings' : '/login'} onClick={closeDrawer} className="category-link"><Icon name="bookings"/>My Bookings</NavLink>
        {isAdmin && <NavLink to="/admin/resources" onClick={closeDrawer} className="category-link">Manage Resources</NavLink>}
        {isAdmin && <NavLink to="/admin/reservations" onClick={closeDrawer} className="category-link">All Bookings</NavLink>}
      </div>
      <div className="profile-card dashboard-profile">
        <p className="profile-label">My Profile</p>
        <div className="profile-avatar">{session ? session.username.slice(0, 1).toUpperCase() : 'R'}</div>
        <h2>{session ? session.username : 'Guest workspace'}</h2>
        <p>{session ? (isAdmin ? 'Administrator' : 'Organization member') : 'Sign in to reserve and track bookings.'}</p>
        {session ? (
          <Link to="/bookings" onClick={closeDrawer} className="text-link">View my bookings</Link>
        ) : (
          <Link to="/login" onClick={closeDrawer} className="button">Sign in</Link>
        )}
        {session && <button type="button" className="dashboard-signout" onClick={signOut}>Sign out</button>}
      </div>
    </aside>
    </>
  )
}
