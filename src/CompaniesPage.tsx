import React, { useState, useEffect } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { Company } from './types'
import { getCompanies, addCompany, updateCompany, deleteCompany } from './utils/storage'

export const CompaniesPage: React.FC = () => {
  const navigate = useNavigate()
  const [companies, setCompanies] = useState<Company[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCompany, setEditingCompany] = useState<Company | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    industry: '',
    headcount: '',
    location: '',
    description: '',
  })

  useEffect(() => {
    loadCompanies()
  }, [])

  const loadCompanies = () => {
    setCompanies(getCompanies())
  }

  const filteredCompanies = companies.filter(
    company =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.location?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenModal = (company?: Company) => {
    if (company) {
      setEditingCompany(company)
      setFormData({
        name: company.name,
        website: company.website || '',
        industry: company.industry || '',
        headcount: company.headcount || '',
        location: company.location || '',
        description: company.description || '',
      })
    } else {
      setEditingCompany(null)
      setFormData({
        name: '',
        website: '',
        industry: '',
        headcount: '',
        location: '',
        description: '',
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingCompany(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCompany) {
      updateCompany(editingCompany.id, formData)
    } else {
      addCompany(formData)
    }
    loadCompanies()
    handleCloseModal()
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      deleteCompany(id)
      loadCompanies()
    }
  }

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">Bitscale</div>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Home</div>
          <Link to="/" className="nav-item">
            My Dashboard
          </Link>
          <div className="sidebar-section-label">CRM</div>
          <Link to="/contacts" className="nav-item">
            Contacts
          </Link>
          <NavLink to="/companies" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Companies
          </NavLink>
          <Link to="/deals" className="nav-item">
            Deals
          </Link>
          <Link to="/activities" className="nav-item">
            Activities
          </Link>
        </nav>
      </aside>

      <main className="main-area">
        <header className="top-bar">
          <div className="top-bar-left">companies</div>
          <div className="top-bar-right">
            <div className="credits-badge">
              <span>{companies.length} companies</span>
            </div>
          </div>
        </header>

        <section className="grids-section">
          <div className="tabs-row">
            <button className="tab active">All Companies</button>
          </div>
          <div className="grids-toolbar">
            <input
              type="text"
              className="search-input"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ color: '#111827' }}
            />
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              + New Company
            </button>
          </div>

          <div className="grids-table">
            <div className="table-header">
              <div className="col-name">Name</div>
              <div className="col-edited-by">Industry</div>
              <div className="col-last-edited">Location</div>
              <div className="col-last-edited">Headcount</div>
              <div className="col-actions">Actions</div>
            </div>
            {filteredCompanies.length === 0 ? (
              <div className="table-row" style={{ gridTemplateColumns: '1fr', textAlign: 'center', padding: '40px' }}>
                <div>No companies found. Create your first company!</div>
              </div>
            ) : (
              filteredCompanies.map(company => (
                <div className="table-row" key={company.id}>
                  <div className="col-name">
                    <span>{company.name}</span>
                  </div>
                  <div className="col-edited-by">{company.industry || '-'}</div>
                  <div className="col-last-edited">{company.location || '-'}</div>
                  <div className="col-last-edited">{company.headcount || '-'}</div>
                  <div className="col-actions">
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px' }}
                      onClick={() => handleOpenModal(company)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px', marginLeft: '4px', color: '#ef4444' }}
                      onClick={() => handleDelete(company.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {showModal && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="modal-shell" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <header className="modal-header">
              <h2>{editingCompany ? 'Edit Company' : 'New Company'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </header>
            <form onSubmit={handleSubmit} style={{ padding: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  className="filter-input"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Website
                  </label>
                  <input
                    type="url"
                    className="filter-input"
                    value={formData.website}
                    onChange={e => setFormData({ ...formData, website: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Industry
                  </label>
                  <input
                    type="text"
                    className="filter-input"
                    value={formData.industry}
                    onChange={e => setFormData({ ...formData, industry: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Location
                  </label>
                  <input
                    type="text"
                    className="filter-input"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Headcount
                  </label>
                  <input
                    type="text"
                    className="filter-input"
                    value={formData.headcount}
                    onChange={e => setFormData({ ...formData, headcount: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                    placeholder="e.g., 11-50, 1000+"
                  />
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Description
                </label>
                <textarea
                  className="filter-input"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  style={{ width: '100%', minHeight: '80px', resize: 'vertical', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingCompany ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

