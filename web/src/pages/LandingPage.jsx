import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="landing-page">
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <p className="eyebrow">ResourcePortal</p>
          <h1>Reserve the right resource, right when you need it.</h1>
          <p className="landing-lede">
            A simple workspace for reserving meeting rooms, vehicles, laptops and other shared equipment.
            Browse availability, choose a time, and keep every booking in one place.
          </p>
          <div className="landing-actions">
            <Link to="/all-resources" className="button">Explore Resources</Link>
            <Link to="/about" className="ghost">About ResourcePortal</Link>
          </div>
        </div>
        <div className="landing-hero-panel" aria-label="ResourcePortal booking overview">
          <p className="eyebrow">One portal. Every resource.</p>
          <div className="landing-stat"><strong>Meeting Rooms</strong><span>Collaborate without scheduling conflicts.</span></div>
          <div className="landing-stat"><strong>Vehicles</strong><span>Plan business travel and shared transport.</span></div>
          <div className="landing-stat"><strong>Laptops & Equipment</strong><span>Reserve the tools your team needs.</span></div>
        </div>
      </section>
      <section className="landing-feature-grid">
        <article><span>01</span><h2>Browse publicly</h2><p>Explore all resources, meeting rooms and vehicles without signing in.</p></article>
        <article><span>02</span><h2>Choose a resource</h2><p>Review the image, description, location, capacity and hourly rental price.</p></article>
        <article><span>03</span><h2>Sign in to reserve</h2><p>Authentication keeps your booking history secure and lets you manage reservations.</p></article>
      </section>
    </div>
  )
}
