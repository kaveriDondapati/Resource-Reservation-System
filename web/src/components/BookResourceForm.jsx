import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api.js'
import Banner from './Banner.jsx'
import { isLaptopResource } from '../format.js'

const CATEGORY_OPTIONS = [
  { value: 'MEETING_ROOM', label: 'Meeting Rooms', match: (r) => r.type === 'MEETING_ROOM' },
  { value: 'LAPTOP', label: 'Laptops', match: isLaptopResource },
  { value: 'EQUIPMENT', label: 'Equipment', match: (r) => r.type === 'EQUIPMENT' && !isLaptopResource(r) },
  { value: 'DESK', label: 'Desks', match: (r) => r.type === 'DESK' },
  { value: 'VEHICLE', label: 'Vehicles', match: (r) => r.type === 'VEHICLE' }
]

export default function BookResourceForm() {
  const navigate = useNavigate()
  const [resources, setResources] = useState([])
  const [category, setCategory] = useState('')
  const [resourceId, setResourceId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError('')
    api('/api/resources')
      .then((data) => {
        if (!ignore) setResources(data.filter((item) => item.active !== false))
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [])

  const availableCategories = useMemo(() => CATEGORY_OPTIONS.filter((option) =>
    resources.some(option.match)), [resources])

  useEffect(() => {
    if (!category && availableCategories.length) {
      setCategory(availableCategories[0].value)
    } else if (category && !availableCategories.some((option) => option.value === category)) {
      setCategory(availableCategories[0]?.value || '')
    }
  }, [availableCategories, category])

  const categoryOption = CATEGORY_OPTIONS.find((option) => option.value === category)
  const categoryResources = categoryOption ? resources.filter(categoryOption.match) : []

  useEffect(() => {
    setResourceId(categoryResources[0]?.id ? String(categoryResources[0].id) : '')
  }, [category])

  function continueToBooking() {
    if (!resourceId) return
    navigate(`/resources/${resourceId}`, { state: { resourceId: Number(resourceId) } })
  }

  return (
    <section className="booking-section">
      <div className="booking-heading">
        <p className="eyebrow">Quick reservation</p>
        <h2>Book a Resource</h2>
        <p>Select a resource type, then choose the actual resource name from the Resource Service.</p>
      </div>
      <Banner>{error}</Banner>
      {loading && <p className="muted">Loading available resources…</p>}
      {!loading && availableCategories.length === 0 && !error && (
        <p className="empty">No resources are currently available.</p>
      )}
      {!loading && availableCategories.length > 0 && (
        <div className="booking-form">
          <label>
            Resource type
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {availableCategories.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
          <label>
            Resource name
            <select value={resourceId} onChange={(event) => setResourceId(event.target.value)} disabled={!categoryResources.length}>
              {!categoryResources.length && <option value="">No resources available</option>}
              {categoryResources.map((resource) => (
                <option key={resource.id} value={resource.id}>{resource.name}</option>
              ))}
            </select>
          </label>
          <button type="button" className="button booking-continue" disabled={!resourceId} onClick={continueToBooking}>
            Continue to Booking
          </button>
        </div>
      )}
    </section>
  )
}
