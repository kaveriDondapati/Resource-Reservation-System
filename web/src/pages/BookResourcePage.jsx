import AssetSidebar from '../components/AssetSidebar.jsx'
import BookResourceForm from '../components/BookResourceForm.jsx'

export default function BookResourcePage() {
  return (
    <section className="book-resource-page">
      <div className="dashboard-grid">
        <AssetSidebar activeCategory="BOOK" />
        <main className="dashboard-main">
          <header className="dashboard-head">
            <div>
              <p className="eyebrow">Quick reservation</p>
              <h1>Book a Resource</h1>
              <p className="lede">Select a resource category and resource name, then continue to the existing reservation form.</p>
            </div>
          </header>
          <BookResourceForm />
        </main>
      </div>
    </section>
  )
}
