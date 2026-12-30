import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'
import { useAuth } from '../auth.jsx'
import Banner from '../components/Banner.jsx'
import BookingHistoryTable from '../components/BookingHistoryTable.jsx'

export default function BookingsPage() {
  const { session } = useAuth()
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    return api('/api/reservations/me', { token: session.token })
      .then((data) => {
        setRows(data)
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [session.token])

  async function cancel(id) {
    if (!window.confirm('Cancel this booking?')) return
    setError('')
    try {
      await api(`/api/reservations/${id}/cancel`, { method: 'POST', token: session.token })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="booking-history-page">
      <header className="page-head">
        <p className="eyebrow">Yours</p>
        <h1>My bookings</h1>
        <p className="booking-history-subtitle">Review your booking history, dates, purposes and current status.</p>
      </header>
      <Banner>{error}</Banner>
      {loading && <p className="muted">Loading bookings…</p>}
      {!loading && rows.length === 0 && <p className="empty">You have no bookings yet. <Link to="/all-resources">Browse resources</Link>.</p>}
      {!loading && rows.length > 0 && (
        <BookingHistoryTable rows={rows} onCancel={cancel} />
      )}
    </section>
  )
}
