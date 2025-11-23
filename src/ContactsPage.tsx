import React, { useState, useEffect } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { Contact } from './types'
import { getContacts, addContact, updateContact, deleteContact } from './utils/storage'

export const ContactsPage: React.FC = () => {
  const navigate = useNavigate()
  const [contacts, setContacts] = useState<Contact[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
    company: '',
    linkedInUrl: '',
    location: '',
    notes: '',
  })

  useEffect(() => {
    loadContacts()
  }, [])

  const loadContacts = () => {
    setContacts(getContacts())
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const filteredContacts = contacts.filter(
    contact =>
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenModal = (contact?: Contact) => {
    if (contact) {
      setEditingContact(contact)
      setFormData({
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        phone: contact.phone || '',
        jobTitle: contact.jobTitle || '',
        company: contact.company || '',
        linkedInUrl: contact.linkedInUrl || '',
        location: contact.location || '',
        notes: contact.notes || '',
      })
    } else {
      setEditingContact(null)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        jobTitle: '',
        company: '',
        linkedInUrl: '',
        location: '',
        notes: '',
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingContact(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingContact) {
      updateContact(editingContact.id, formData)
    } else {
      addContact(formData)
    }
    loadContacts()
    handleCloseModal()
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      deleteContact(id)
      loadContacts()
    }
  }

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">Bitscale</div>
        </div>
        <div className="sidebar-profile">
          <div className="avatar-circle">G</div>
          <div className="profile-info">
            <div className="profile-name">GTM Spaces</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Home</div>
          <Link to="/" className="nav-item">
            My Dashboard
          </Link>
          <Link to="/find-people" className="nav-item">
            Find People
          </Link>
          <div className="sidebar-section-label">CRM</div>
          <NavLink to="/contacts" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Contacts
          </NavLink>
          <Link to="/companies" className="nav-item">
            Companies
          </Link>
          <Link to="/deals" className="nav-item">
            Deals
          </Link>
          <Link to="/activities" className="nav-item">
            Activities
          </Link>
          <div className="sidebar-section-label">Other</div>
          <button className="nav-item">Documentation</button>
          <button className="nav-item">Settings</button>
        </nav>
        <div className="sidebar-footer">
          <div className="footer-card">
            <div className="footer-title">Bitscale</div>
            <div className="footer-subtitle">Get support at Bitscale</div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="top-bar">
          <div className="top-bar-left">contacts</div>
          <div className="top-bar-right">
            <div className="credits-badge">
              <span>{contacts.length} contacts</span>
            </div>
            <div className="top-avatar-group">
              <div className="avatar-circle small">T</div>
            </div>
          </div>
        </header>

        <section className="grids-section">
          <div className="tabs-row">
            <button className="tab active">All Contacts</button>
          </div>
          <div className="grids-toolbar">
            <input
              type="text"
              className="search-input"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={handleSearch}
              style={{ color: '#111827' }}
            />
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              + New Contact
            </button>
          </div>

          <div className="grids-table">
            <div className="table-header">
              <div className="col-name">Name</div>
              <div className="col-edited-by">Email</div>
              <div className="col-last-edited">Company</div>
              <div className="col-last-edited">Job Title</div>
              <div className="col-actions">Actions</div>
            </div>
            {filteredContacts.length === 0 ? (
              <div className="table-row" style={{ gridTemplateColumns: '1fr', textAlign: 'center', padding: '40px' }}>
                <div>No contacts found. Create your first contact!</div>
              </div>
            ) : (
              filteredContacts.map(contact => (
                <div
                  className="table-row"
                  key={contact.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/contacts/${contact.id}`)}
                >
                  <div className="col-name">
                    <span>
                      {contact.firstName} {contact.lastName}
                    </span>
                  </div>
                  <div className="col-edited-by">{contact.email}</div>
                  <div className="col-last-edited">{contact.company || '-'}</div>
                  <div className="col-last-edited">{contact.jobTitle || '-'}</div>
                  <div className="col-actions" onClick={e => e.stopPropagation()}>
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px' }}
                      onClick={() => handleOpenModal(contact)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-ghost"
                      style={{ fontSize: '12px', padding: '4px 8px', marginLeft: '4px', color: '#ef4444' }}
                      onClick={() => handleDelete(contact.id)}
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
              <h2>{editingContact ? 'Edit Contact' : 'New Contact'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </header>
            <form onSubmit={handleSubmit} style={{ padding: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="filter-input"
                    value={formData.firstName}
                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="filter-input"
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="filter-input"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="filter-input"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Job Title
                  </label>
                  <input
                    type="text"
                    className="filter-input"
                    value={formData.jobTitle}
                    onChange={e => setFormData({ ...formData, jobTitle: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Company
                </label>
                <input
                  type="text"
                  className="filter-input"
                  value={formData.company}
                  onChange={e => setFormData({ ...formData, company: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    className="filter-input"
                    value={formData.linkedInUrl}
                    onChange={e => setFormData({ ...formData, linkedInUrl: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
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
                  {editingContact ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

