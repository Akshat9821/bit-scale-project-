import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Deal, Contact, Company } from './types'
import { getDeals, addDeal, updateDeal, deleteDeal } from './utils/storage'
import { getContacts } from './utils/storage'
import { getCompanies } from './utils/storage'

export const DealsPage: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [companies, setCompanies] = useState<Company[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    contactId: '',
    companyId: '',
    value: '',
    currency: 'USD',
    stage: 'prospecting' as Deal['stage'],
    probability: '50',
    expectedCloseDate: '',
    notes: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setDeals(getDeals())
    setContacts(getContacts())
    setCompanies(getCompanies())
  }

  const filteredDeals = deals.filter(
    deal =>
      deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.stage.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenModal = (deal?: Deal) => {
    if (deal) {
      setEditingDeal(deal)
      setFormData({
        title: deal.title,
        contactId: deal.contactId || '',
        companyId: deal.companyId || '',
        value: deal.value.toString(),
        currency: deal.currency,
        stage: deal.stage,
        probability: deal.probability.toString(),
        expectedCloseDate: deal.expectedCloseDate || '',
        notes: deal.notes || '',
      })
    } else {
      setEditingDeal(null)
      setFormData({
        title: '',
        contactId: '',
        companyId: '',
        value: '',
        currency: 'USD',
        stage: 'prospecting',
        probability: '50',
        expectedCloseDate: '',
        notes: '',
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingDeal(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const dealData = {
      ...formData,
      value: parseFloat(formData.value) || 0,
      probability: parseInt(formData.probability) || 0,
      contactId: formData.contactId || undefined,
      companyId: formData.companyId || undefined,
      expectedCloseDate: formData.expectedCloseDate || undefined,
      notes: formData.notes || undefined,
    }
    if (editingDeal) {
      updateDeal(editingDeal.id, dealData)
    } else {
      addDeal(dealData)
    }
    loadData()
    handleCloseModal()
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      deleteDeal(id)
      loadData()
    }
  }

  const getStageColor = (stage: Deal['stage']) => {
    const colors: Record<Deal['stage'], string> = {
      'prospecting': '#f59e0b',
      'qualification': '#3b82f6',
      'proposal': '#8b5cf6',
      'negotiation': '#ec4899',
      'closed-won': '#10b981',
      'closed-lost': '#ef4444',
    }
    return colors[stage] || '#6b7280'
  }

  const totalValue = deals.reduce((sum, deal) => sum + deal.value, 0)
  const wonDeals = deals.filter(d => d.stage === 'closed-won')
  const wonValue = wonDeals.reduce((sum, deal) => sum + deal.value, 0)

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
          <Link to="/companies" className="nav-item">
            Companies
          </Link>
          <NavLink to="/deals" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Deals
          </NavLink>
          <Link to="/activities" className="nav-item">
            Activities
          </Link>
        </nav>
      </aside>

      <main className="main-area">
        <header className="top-bar">
          <div className="top-bar-left">deals</div>
          <div className="top-bar-right">
            <div className="credits-badge">
              <span>{deals.length} deals</span>
            </div>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <div className="card">
            <div className="card-title">Total Pipeline</div>
            <div style={{ fontSize: '24px', fontWeight: 600 }}>
              ${totalValue.toLocaleString()}
            </div>
          </div>
          <div className="card">
            <div className="card-title">Won Deals</div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: '#10b981' }}>
              ${wonValue.toLocaleString()}
            </div>
          </div>
          <div className="card">
            <div className="card-title">Active Deals</div>
            <div style={{ fontSize: '24px', fontWeight: 600 }}>
              {deals.filter(d => !d.stage.startsWith('closed-')).length}
            </div>
          </div>
        </div>

        <section className="grids-section">
          <div className="tabs-row">
            <button className="tab active">All Deals</button>
          </div>
          <div className="grids-toolbar">
            <input
              type="text"
              className="search-input"
              placeholder="Search deals..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ color: '#111827' }}
            />
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              + New Deal
            </button>
          </div>

          <div className="grids-table">
            <div className="table-header">
              <div className="col-name">Title</div>
              <div className="col-edited-by">Value</div>
              <div className="col-last-edited">Stage</div>
              <div className="col-last-edited">Probability</div>
              <div className="col-actions">Actions</div>
            </div>
            {filteredDeals.length === 0 ? (
              <div className="table-row" style={{ gridTemplateColumns: '1fr', textAlign: 'center', padding: '40px' }}>
                <div>No deals found. Create your first deal!</div>
              </div>
            ) : (
              filteredDeals.map(deal => (
                <div className="table-row" key={deal.id}>
                  <div className="col-name">
                    <span>{deal.title}</span>
                  </div>
                  <div className="col-edited-by">
                    {deal.currency} {deal.value.toLocaleString()}
                  </div>
                  <div className="col-last-edited">
                    <span
                      style={{
                        fontSize: '11px',
                        padding: '4px 8px',
                        borderRadius: '9999px',
                        background: getStageColor(deal.stage) + '20',
                        color: getStageColor(deal.stage),
                        textTransform: 'capitalize',
                      }}
                    >
                      {deal.stage.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="col-last-edited">{deal.probability}%</div>
                  <div className="col-actions">
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px' }}
                      onClick={() => handleOpenModal(deal)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px', marginLeft: '4px', color: '#ef4444' }}
                      onClick={() => handleDelete(deal.id)}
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
              <h2>{editingDeal ? 'Edit Deal' : 'New Deal'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </header>
            <form onSubmit={handleSubmit} style={{ padding: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Deal Title *
                </label>
                <input
                  type="text"
                  required
                  className="filter-input"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Value *
                  </label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    className="filter-input"
                    value={formData.value}
                    onChange={e => setFormData({ ...formData, value: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Currency
                  </label>
                  <select
                    className="filter-input"
                    value={formData.currency}
                    onChange={e => setFormData({ ...formData, currency: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Stage
                  </label>
                  <select
                    className="filter-input"
                    value={formData.stage}
                    onChange={e => setFormData({ ...formData, stage: e.target.value as Deal['stage'] })}
                    style={{ width: '100%', color: '#111827' }}
                  >
                    <option value="prospecting">Prospecting</option>
                    <option value="qualification">Qualification</option>
                    <option value="proposal">Proposal</option>
                    <option value="negotiation">Negotiation</option>
                    <option value="closed-won">Closed Won</option>
                    <option value="closed-lost">Closed Lost</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Probability (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="filter-input"
                    value={formData.probability}
                    onChange={e => setFormData({ ...formData, probability: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Contact
                  </label>
                  <select
                    className="filter-input"
                    value={formData.contactId}
                    onChange={e => setFormData({ ...formData, contactId: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  >
                    <option value="">None</option>
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.firstName} {c.lastName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Company
                  </label>
                  <select
                    className="filter-input"
                    value={formData.companyId}
                    onChange={e => setFormData({ ...formData, companyId: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  >
                    <option value="">None</option>
                    {companies.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Expected Close Date
                </label>
                <input
                  type="date"
                  className="filter-input"
                  value={formData.expectedCloseDate}
                  onChange={e => setFormData({ ...formData, expectedCloseDate: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Notes
                </label>
                <textarea
                  className="filter-input"
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  style={{ width: '100%', minHeight: '80px', resize: 'vertical', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingDeal ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

