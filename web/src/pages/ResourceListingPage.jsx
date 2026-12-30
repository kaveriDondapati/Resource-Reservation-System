import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'
import AssetSidebar from '../components/AssetSidebar.jsx'
import Banner from '../components/Banner.jsx'
import { isLaptopResource, typeLabel } from '../format.js'
import { useAuth } from '../auth.jsx'

const FILTERS = [
  { value: 'ALL', label: 'All' },
  { value: 'MEETING_ROOM', label: 'Meeting Rooms' },
  { value: 'LAPTOP', label: 'Laptops' },
  { value: 'EQUIPMENT', label: 'Equipment' },
  { value: 'DESK', label: 'Desks' },
  { value: 'VEHICLE', label: 'Vehicles' }
]

const CATEGORY_SECTIONS = [
  { key: 'MEETING_ROOM', title: 'Meeting Rooms', route: '/meeting-rooms', match: (resource) => resource.type === 'MEETING_ROOM' },
  { key: 'LAPTOP', title: 'Laptops', route: '/laptops', match: isLaptopResource },
  { key: 'EQUIPMENT', title: 'Equipment', route: '/equipment', match: (resource) => resource.type === 'EQUIPMENT' && !isLaptopResource(resource) },
  { key: 'DESK', title: 'Desks', route: '/desks', match: (resource) => resource.type === 'DESK' },
  { key: 'VEHICLE', title: 'Vehicles', route: '/vehicles', match: (resource) => resource.type === 'VEHICLE' }
]

export default function ResourceListingPage({ category = 'ALL', title = 'All Resources', publicView = false }) {
  const { session } = useAuth()
  const [resources, setResources] = useState([])
  const [bookedIds, setBookedIds] = useState(new Set())
  const [filter, setFilter] = useState(category)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError('')
    Promise.all([
      api(publicView ? '/api/resources' : '/api/resources?includeInactive=true'),
      api('/api/reservations/availability')
    ])
      .then(([resourceData, availability]) => {
        if (!ignore) {
          setResources(resourceData)
          setBookedIds(new Set(availability))
        }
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
  }, [publicView])

  function categoryMatch(resource, value) {
    const text = `${resource.name} ${resource.description || ''}`.toLowerCase()
    if (value === 'ALL') return true
    if (value === 'MEETING_ROOM') return resource.type === 'MEETING_ROOM'
    if (value === 'VEHICLE') return resource.type === 'VEHICLE'
    if (value === 'LAPTOP') return isLaptopResource(resource)
    if (value === 'EQUIPMENT') return resource.type === 'EQUIPMENT' && !isLaptopResource(resource)
    if (value === 'DESK') return resource.type === 'DESK'
    return false
  }

  function resourceCategory(resource) {
    const text = `${resource.name} ${resource.description || ''}`.toLowerCase()
    if (isLaptopResource(resource)) return 'Laptop'
    if (text.includes('projector')) return 'Projector'
    if (text.includes('camera')) return 'Camera'
    return typeLabel(resource.type)
  }

  function fallbackImage(resource) {
    const text = `${resource.name} ${resource.description || ''}`.toLowerCase()
    if (isLaptopResource(resource)) return '/images/laptop.svg'
    if (text.includes('projector')) return '/images/projector.svg'
    if (resource.type === 'MEETING_ROOM') return '/images/meeting-room.svg'
    if (resource.type === 'VEHICLE') return '/images/vehicle.svg'
    if (resource.type === 'DESK') return '/images/desk.svg'
    return '/images/equipment.svg'
  }

  const visibleResources = useMemo(() => {
    const selected = category === 'ALL' ? filter : category
    const term = search.trim().toLowerCase()
    return resources.filter((resource) => {
      const text = `${resource.name} ${resource.description || ''} ${resource.location || ''} ${resourceCategory(resource)}`.toLowerCase()
      return categoryMatch(resource, selected) && text.includes(term)
    })
  }, [resources, filter, search, category])

  function renderCard(resource) {
    const status = !resource.active ? 'Unavailable' : bookedIds.has(resource.id) ? 'Booked' : 'Available'
    return (
      <article key={resource.id} className="resource-card">
        <img
          src={resource.imageUrl || fallbackImage(resource)}
          alt={resource.name}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = fallbackImage(resource)
          }}
        />
        <div className="resource-card-body">
          <span className="resource-category">{resourceCategory(resource)}</span>
          <h2>{resource.name}</h2>
          <p className="resource-description">{resource.description || 'No description yet.'}</p>
          <p className="resource-rate">Rental Price: ₹{Number(resource.hourlyRate ?? 0).toFixed(2)} / hour</p>
          <p className="resource-location">{resource.location} · capacity {resource.capacity}</p>
          <div className="resource-card-foot">
            <span className={`availability-badge ${status.toLowerCase()}`}>{status}</span>
            <Link
              to={session ? `/resources/${resource.id}` : '/login'}
              state={session ? { resourceId: resource.id } : { from: `/resources/${resource.id}` }}
              className="book-now"
              aria-disabled={status === 'Unavailable'}
              onClick={(event) => {
                if (status === 'Unavailable') event.preventDefault()
              }}
            >
              {status === 'Unavailable' ? 'Unavailable' : 'Book Now'}
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <section className={publicView ? 'resource-listing-page public-resource-page' : 'resource-listing-page'}>
      {!publicView && <AssetSidebar activeCategory={category} />}
      <main className="resource-listing-main">
        <header className="resource-listing-head">
          <p className="eyebrow">ResourcePortal</p>
          <h1 >{title}</h1>
          <p>{category === 'ALL' ? 'Browse every available resource in one place.' : `Browse available ${title.toLowerCase()}.`}</p>
        </header>
        <Banner>{error}</Banner>
        <div className="resource-listing-toolbar">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search resources by name, category or location..."
            aria-label="Search resources"
          />
          {category === 'ALL' && (
            <div className="resource-filter-chips">
              {FILTERS.map((item) => (
                <button key={item.value} type="button" className={filter === item.value ? 'chip on' : 'chip'} onClick={() => setFilter(item.value)}>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {loading && <p className="muted resource-loading">Loading resources…</p>}
        {!loading && !error && visibleResources.length === 0 && (
          <p className="empty">No resources match this search or category.</p>
        )}
        {category === 'ALL' && filter === 'ALL' ? (
          <div className="resource-category-sections">
            {CATEGORY_SECTIONS.map((section) => {
              const sectionResources = visibleResources.filter(section.match)
              if (!sectionResources.length) return null
              return (
                <section key={section.key} className="resource-category-section">
                  <header className="resource-category-heading">
                    <h2>{section.title}</h2>
                    <Link to={section.route}>View All</Link>
                  </header>
                  <div className="resource-listing-grid">
                    {sectionResources.map(renderCard)}
                  </div>
                </section>
              )
            })}
          </div>
        ) : (
          <div className="resource-listing-grid">
            {visibleResources.map(renderCard)}
          </div>
        )}
      </main>
    </section>
  )
}
