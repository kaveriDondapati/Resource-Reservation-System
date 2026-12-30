import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api.js'
import { useAuth } from '../auth.jsx'
import Banner from '../components/Banner.jsx'
import AssetSidebar from '../components/AssetSidebar.jsx'
import { nextHourRange, toApiDateTime, typeLabel } from '../format.js'

export default function ResourcePage({ publicView = false }) {
  const { id } = useParams()
  const { session } = useAuth()
  const [resource, setResource] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const range = nextHourRange()
  const [form, setForm] = useState({
    startTime: range.start,
    endTime: range.end,
    purpose: ''
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError('')
    api(`/api/resources/${id}`)
      .then((data) => {
        if (!ignore) {
          setResource(data)
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })
    return () => {
      ignore = true
    }
  }, [id])

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      await api('/api/reservations', {
        method: 'POST',
        token: session.token,
        body: {
          resourceId: Number(id),
          startTime: toApiDateTime(form.startTime),
          endTime: toApiDateTime(form.endTime),
          purpose: form.purpose
        }
      })
      setNotice('Booked. It is confirmed.')
      setForm((current) => ({ ...current, purpose: '' }))
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className={publicView ? 'resource-booking-page public-resource-booking' : 'resource-booking-page'}>
        <div className="dashboard-grid">
          {!publicView && <AssetSidebar />}
          <main className="dashboard-main resource-booking-main"><p className="muted">Loading resource…</p></main>
        </div>
      </section>
    )
  }
  if (!resource) {
    return (
      <section className={publicView ? 'resource-booking-page public-resource-booking' : 'resource-booking-page'}>
        <div className="dashboard-grid">
          {!publicView && <AssetSidebar />}
          <main className="dashboard-main resource-booking-main"><Banner>{error || 'Resource not found'}</Banner></main>
        </div>
      </section>
    )
  }

  return (
    <section className={publicView ? 'resource-booking-page public-resource-booking' : 'resource-booking-page'}>
      <div className="dashboard-grid">
        {!publicView && <AssetSidebar />}
        <main className="dashboard-main resource-booking-main">
          <div className="resource-booking-content">
            <Link to={session ? '/dashboard' : '/'} className="back resource-back">{session ? 'Dashboard' : 'Home'}</Link>
            <section className="resource-summary">
              <p className="eyebrow">{typeLabel(resource.type)}</p>
              <h1>{resource.name}</h1>
              <p className="resource-summary-meta">{resource.location} · capacity {resource.capacity}</p>
              <p className="resource-summary-description">{resource.description || 'No description yet.'}</p>
              <p className="resource-summary-rate">
                Rental Price: ₹{Number(resource.hourlyRate ?? 0).toFixed(2)} / hour
              </p>
              {!resource.active && <Banner>This resource is inactive and cannot be booked.</Banner>}
            </section>
            <section className="reservation-card">
              <div className="reservation-card-heading">
                <p className="eyebrow">Reservation details</p>
                <h2>Reserve this resource</h2>
                <p>Choose a start and end time for your booking.</p>
              </div>
              {!session && (
                <p className="reservation-sign-in">Sign in to hold this resource. <Link to="/login" state={{ from: `/resources/${id}` }}>Sign in</Link></p>
              )}
              {session && (
                <form onSubmit={submit} className="reservation-form">
                  <label>
                    Starts
                    <input type="datetime-local" name="startTime" value={form.startTime} onChange={update} required />
                  </label>
                  <label>
                    Ends
                    <input type="datetime-local" name="endTime" value={form.endTime} onChange={update} required />
                  </label>
                  <label>
                    Purpose
                    <input name="purpose" value={form.purpose} onChange={update} maxLength={500} placeholder="Sprint planning" />
                  </label>
                  <p className="hint reservation-hint">End must be after the start, the slot cannot be in the past, and the booking can last at most 24 hours.</p>
                  <Banner>{error}</Banner>
                  <Banner kind="ok">{notice}</Banner>
                  <button type="submit" className="button reservation-submit" disabled={saving || !resource.active}>
                    {saving ? 'Booking…' : 'Confirm Booking'}
                  </button>
                </form>
              )}
            </section>
          </div>
        </main>
      </div>
    </section>
  )
}
