import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Activity, Contact, Company, Deal } from './types'
import { getActivities, addActivity, updateActivity, deleteActivity } from './utils/storage'
import { getContacts } from './utils/storage'
import { getCompanies } from './utils/storage'
import { getDeals } from './utils/storage'

export const ActivitiesPage: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [companies, setCompanies] = useState<Company[]>([])
  const [deals, setDeals] = useState<Deal[]>([])
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all')
  const [typeFilter, setTypeFilter] = useState<Activity['type'] | 'all'>('all')
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    type: 'note' as Activity['type'],
    title: '',
    description: '',
    contactId: '',
    companyId: '',
    dealId: '',
    dueDate: '',
    completed: false,
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setActivities(getActivities().sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ))
    setContacts(getContacts())
    setCompanies(getCompanies())
    setDeals(getDeals())
  }

  const filteredActivities = activities.filter(activity => {
    if (filter === 'pending' && activity.completed) return false
    if (filter === 'completed' && !activity.completed) return false
    if (typeFilter !== 'all' && activity.type !== typeFilter) return false
    return true
  })

  const handleOpenModal = () => {
    setFormData({
      type: 'note',
      title: '',
      description: '',
      contactId: '',
      companyId: '',
      dealId: '',
      dueDate: '',
      completed: false,
    })
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addActivity({
      ...formData,
      contactId: formData.contactId || undefined,
      companyId: formData.companyId || undefined,
      dealId: formData.dealId || undefined,
      dueDate: formData.dueDate || undefined,
      description: formData.description || undefined,
    })
    loadData()
    handleCloseModal()
  }

  const handleToggleComplete = (id: string, completed: boolean) => {
    updateActivity(id, { completed: !completed })
    loadData()
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      deleteActivity(id)
      loadData()
    }
  }

  const getTypeIcon = (type: Activity['type']) => {
    const icons: Record<Activity['type'], string> = {
      call: '📞',
      email: '✉️',
      meeting: '📅',
      note: '📝',
      task: '✓',
    }
    return icons[type] || '📝'
  }

  const getRelatedName = (activity: Activity) => {
    if (activity.contactId) {
      const contact = contacts.find(c => c.id === activity.contactId)
      return contact ? `${contact.firstName} ${contact.lastName}` : null
    }
    if (activity.companyId) {
      const company = companies.find(c => c.id === activity.companyId)
      return company ? company.name : null
    }
    if (activity.dealId) {
      const deal = deals.find(d => d.id === activity.dealId)
      return deal ? deal.title : null
    }
    return null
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
          <Link to="/companies" className="nav-item">
            Companies
          </Link>
          <Link to="/deals" className="nav-item">
            Deals
          </Link>
          <NavLink to="/activities" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Activities
          </NavLink>
        </nav>
      </aside>

      <main className="main-area">
        <header className="top-bar">
          <div className="top-bar-left">activities</div>
          <div className="top-bar-right">
            <div className="credits-badge">
              <span>{activities.filter(a => !a.completed).length} pending</span>
            </div>
          </div>
        </header>

        <section className="grids-section">
          <div className="tabs-row">
            <button
              className={`tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`tab ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button
              className={`tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          <div className="grids-toolbar">
            <select
              className="search-input"
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value as Activity['type'] | 'all')}
              style={{ color: '#111827', minWidth: '150px' }}
            >
              <option value="all">All Types</option>
              <option value="call">Call</option>
              <option value="email">Email</option>
              <option value="meeting">Meeting</option>
              <option value="note">Note</option>
              <option value="task">Task</option>
            </select>
            <button className="btn-primary" onClick={handleOpenModal}>
              + New Activity
            </button>
          </div>

          <div style={{ padding: '16px' }}>
            {filteredActivities.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
                No activities found. Create your first activity!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredActivities.map(activity => (
                  <div
                    key={activity.id}
                    style={{
                      padding: '16px',
                      background: '#ffffff',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      opacity: activity.completed ? 0.7 : 1,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '20px' }}>{getTypeIcon(activity.type)}</span>
                          <span
                            style={{
                              fontSize: '11px',
                              padding: '2px 8px',
                              borderRadius: '9999px',
                              background: '#eef2ff',
                              color: '#1d4ed8',
                              textTransform: 'uppercase',
                            }}
                          >
                            {activity.type}
                          </span>
                          <span style={{ fontSize: '16px', fontWeight: 500 }}>{activity.title}</span>
                          {activity.completed && (
                            <span style={{ fontSize: '12px', color: '#10b981' }}>✓ Completed</span>
                          )}
                        </div>
                        {activity.description && (
                          <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '8px', marginLeft: '28px' }}>
                            {activity.description}
                          </div>
                        )}
                        <div style={{ display: 'flex', gap: '16px', marginLeft: '28px', fontSize: '12px', color: '#6b7280' }}>
                          {getRelatedName(activity) && (
                            <span>Related: {getRelatedName(activity)}</span>
                          )}
                          {activity.dueDate && (
                            <span>Due: {new Date(activity.dueDate).toLocaleDateString()}</span>
                          )}
                          <span>Created: {new Date(activity.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {activity.type === 'task' && (
                          <button
                            className="btn-secondary"
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                            onClick={() => handleToggleComplete(activity.id, activity.completed)}
                          >
                            {activity.completed ? 'Mark Pending' : 'Mark Complete'}
                          </button>
                        )}
                        <button
                          className="btn-ghost"
                          style={{ fontSize: '12px', padding: '4px 8px', color: '#ef4444' }}
                          onClick={() => handleDelete(activity.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {showModal && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="modal-shell" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <header className="modal-header">
              <h2>New Activity</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ✕
              </button>
            </header>
            <form onSubmit={handleSubmit} style={{ padding: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Type *
                </label>
                <select
                  className="filter-input"
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value as Activity['type'] })}
                  style={{ width: '100%', color: '#111827' }}
                >
                  <option value="note">Note</option>
                  <option value="call">Call</option>
                  <option value="email">Email</option>
                  <option value="meeting">Meeting</option>
                  <option value="task">Task</option>
                </select>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Title *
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
              <div style={{ marginBottom: '12px' }}>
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '12px' }}>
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
                <div>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Deal
                  </label>
                  <select
                    className="filter-input"
                    value={formData.dealId}
                    onChange={e => setFormData({ ...formData, dealId: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  >
                    <option value="">None</option>
                    {deals.map(d => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {formData.type === 'task' && (
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    className="filter-input"
                    value={formData.dueDate}
                    onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

