import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-head">
        <p className="eyebrow">About ResourcePortal</p>
        <h1>Shared resources, organized.</h1>
        <p>ResourcePortal helps teams reserve shared spaces and equipment through one clear, secure booking experience.</p>
      </header>
      <section className="about-grid">
        <article>
          <h2>Our purpose</h2>
          <p>Make it easy to find and reserve meeting rooms, vehicles, laptops, desks and other equipment without spreadsheets or scattered messages.</p>
        </article>
        <article>
          <h2>How it works</h2>
          <p>Browse the public catalog, review availability and rental information, then sign in to reserve a resource and manage your bookings.</p>
        </article>
        <article>
          <h2>Built for teams</h2>
          <p>Regular users can reserve and review their bookings. Administrators can manage resources and view all reservations through existing role-based access.</p>
        </article>
      </section>
      <div className="about-actions">
        <Link to="/all-resources" className="button">Browse Resources</Link>
        <Link to="/login" className="ghost">Sign In</Link>
      </div>
    </div>
  )
}
