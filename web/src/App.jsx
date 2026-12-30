import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth.jsx'
import Shell from './components/Shell.jsx'
import ResourcePage from './pages/ResourcePage.jsx'
import BookingsPage from './pages/BookingsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import AdminResourcesPage from './pages/AdminResourcesPage.jsx'
import AdminReservationsPage from './pages/AdminReservationsPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ResourceListingPage from './pages/ResourceListingPage.jsx'
import BookResourcePage from './pages/BookResourcePage.jsx'
import PublicShell from './components/PublicShell.jsx'
import LandingPage from './pages/LandingPage.jsx'
import AboutPage from './pages/AboutPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicShell />}>
        <Route index element={<LandingPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="all-resources" element={<ResourceListingPage category="ALL" title="All Resources" publicView />} />
        <Route path="meeting-rooms" element={<ResourceListingPage category="MEETING_ROOM" title="Meeting Rooms" publicView />} />
        <Route path="vehicles" element={<ResourceListingPage category="VEHICLE" title="Vehicles" publicView />} />
        <Route path="laptops" element={<ResourceListingPage category="LAPTOP" title="Laptops" publicView />} />
        <Route path="equipment" element={<ResourceListingPage category="EQUIPMENT" title="Equipment" publicView />} />
        <Route path="desks" element={<ResourceListingPage category="DESK" title="Desks" publicView />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="resources/:id" element={<ResourcePage publicView />} />
      </Route>
      <Route element={<Shell />}>
        <Route element={<RequireAuth />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="book-resource" element={<BookResourcePage />} />
          <Route path="bookings" element={<BookingsPage />} />
        </Route>
        <Route path="catalog" element={<Navigate to="/all-resources" replace />} />
        <Route element={<RequireAuth admin />}>
          <Route path="admin/resources" element={<AdminResourcesPage />} />
          <Route path="admin/reservations" element={<AdminReservationsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

function RequireAuth({ admin = false }) {
  const { session, isAdmin } = useAuth()
  const location = useLocation()
  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  if (admin && !isAdmin) {
    return <Navigate to="/dashboard" replace />
  }
  return <Outlet />
}
