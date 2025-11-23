import React from 'react'

interface FindPeopleLayoutProps {
  headerAction?: React.ReactNode
}

export const FindPeopleLayout: React.FC<FindPeopleLayoutProps> = ({ headerAction }) => {
  return (
    <div className="modal-shell">
      <header className="modal-header">
        <div className="modal-title-row">
          <h2>Find People</h2>
          <button className="saved-search-pill">Saved Search ▾</button>
        </div>
        {headerAction}
      </header>

      <div className="modal-body">
        <aside className="filters-panel">
          <div className="filter-group">
            <div className="filter-label">People Keyword</div>
            <div className="filter-input">Enter single keyword here...</div>
          </div>

          {[
            { label: 'Job Title', placeholder: 'E.g: Manager, Software Engineer' },
            { label: 'Company Website', placeholder: 'Eg: Google.com, LinkedIn.com' },
            { label: 'Person Location', placeholder: 'Eg: London, Great New York City' },
            { label: 'Company Location', placeholder: 'Eg: United States, UAE' },
            { label: 'Company Headcount', placeholder: 'Eg: 11-50, 10000+' },
            { label: 'Management Level', placeholder: 'Eg: Owner, Founder' },
          ].map((f) => (
            <div className="filter-group" key={f.label}>
              <div className="filter-label with-arrow">
                <span>{f.label}</span>
                <span>▾</span>
              </div>
              <div className="filter-input">{f.placeholder}</div>
            </div>
          ))}

          <div className="filters-footer">
            <button className="btn-ghost">Save Search</button>
            <button className="btn-dark">Preview Result</button>
          </div>
        </aside>

        <section className="results-panel">
          <div className="results-header">
            <span>Found 0 companies. Click preview to view results</span>
            <div className="credits-row">
              <span className="unlock-text">Unlock 100,000 leads with Enterprise Plan*</span>
              <span className="credits-pill">8000 / 50000</span>
            </div>
          </div>

          <div className="results-table-shell">
            <div className="results-columns">
              <span>NAME</span>
              <span>TITLE</span>
              <span>HEADLINE</span>
              <span>LINKEDIN URL</span>
              <span>COMPANY</span>
              <span>COMPANY URL</span>
              <span>COMPANY SIZE</span>
            </div>

            <div className="results-empty">
              <div className="empty-illustration" />
              <div className="empty-text-main">
                Start your Company search, preview, and import companies for enrichment by applying any filter in the left
                panel.
              </div>
              <div className="empty-or">OR</div>
              <div className="empty-text-sub">Import companies from saved search.</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}



