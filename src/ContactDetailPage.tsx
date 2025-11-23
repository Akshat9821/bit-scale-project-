import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Contact, Activity } from './types'
import { getContacts, updateContact, deleteContact } from './utils/storage'
import { getActivities, addActivity } from './utils/storage'

export const ContactDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [contact, setContact] = useState<Contact | null>(null)
  const [activities, setActivities] = useState<Activity[]>([])
  const [showActivityModal, setShowActivityModal] = useState(false)
  const [activityForm, setActivityForm] = useState({
    type: 'note' as Activity['type'],
    title: '',
    description: '',
    dueDate: '',
  })

  useEffect(() => {
    if (id) {
      const contacts = getContacts()
      const found = contacts.find(c => c.id === id)
      if (found) {
        setContact(found)
        loadActivities()
      } else {
        navigate('/contacts')
      }
    }
  }, [id, navigate])

  const loadActivities = () => {
    if (!id) return
    const allActivities = getActivities()
    setActivities(allActivities.filter(a => a.contactId === id).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ))
  }

  const handleDelete = () => {
    if (!id) return
    if (window.confirm('Are you sure you want to delete this contact?')) {
      deleteContact(id)
      navigate('/contacts')
    }
  }

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return
    addActivity({
      ...activityForm,
      contactId: id,
      completed: activityForm.type === 'task' ? false : true,
    })
    setActivityForm({ type: 'note', title: '', description: '', dueDate: '' })
    setShowActivityModal(false)
    loadActivities()
  }

  if (!contact) return <div>Loading...</div>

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
          <Link to="/contacts" className="nav-item nav-item-active">
            Contacts
          </Link>
          <Link to="/companies" className="nav-item">
            Companies
          </Link>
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
          <div className="top-bar-left">
            <Link to="/contacts" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '13px' }}>
              ← Back to Contacts
            </Link>
          </div>
          <div className="top-bar-right">
            <button className="btn-secondary" onClick={() => setShowActivityModal(true)}>
              + Add Activity
            </button>
            <button className="btn-primary" onClick={() => navigate(`/contacts/${id}/edit`)}>
              Edit Contact
            </button>
          </div>
        </header>

        <section className="welcome-section" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div className="avatar-circle" style={{ width: '64px', height: '64px', fontSize: '24px' }}>
              {contact.firstName[0]}{contact.lastName[0]}
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '24px' }}>
                {contact.firstName} {contact.lastName}
              </h1>
              <p style={{ margin: '4px 0 0', color: '#6b7280' }}>{contact.jobTitle || 'No title'}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Email</div>
              <div style={{ fontSize: '14px' }}>{contact.email}</div>
            </div>
            {contact.phone && (
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Phone</div>
                <div style={{ fontSize: '14px' }}>{contact.phone}</div>
              </div>
            )}
            {contact.company && (
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Company</div>
                <div style={{ fontSize: '14px' }}>{contact.company}</div>
              </div>
            )}
            {contact.location && (
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Location</div>
                <div style={{ fontSize: '14px' }}>{contact.location}</div>
              </div>
            )}
            {contact.linkedInUrl && (
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>LinkedIn</div>
                <a href={contact.linkedInUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: '#1d4ed8' }}>
                  View Profile
                </a>
              </div>
            )}
          </div>

          {contact.notes && (
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Notes</div>
              <div style={{ fontSize: '14px', whiteSpace: 'pre-wrap' }}>{contact.notes}</div>
            </div>
          )}
        </section>

        <section className="grids-section">
          <div className="tabs-row">
            <button className="tab active">Activity Timeline</button>
          </div>
          <div style={{ padding: '16px' }}>
            {activities.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
                No activities yet. Add one to get started!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {activities.map(activity => (
                  <div
                    key={activity.id}
                    style={{
                      padding: '12px',
                      background: '#ffffff',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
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
                          <span style={{ fontSize: '14px', fontWeight: 500 }}>{activity.title}</span>
                        </div>
                        {activity.description && (
                          <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
                            {activity.description}
                          </div>
                        )}
                      </div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>
                        {new Date(activity.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {showActivityModal && (
        <div className="modal-backdrop" onClick={() => setShowActivityModal(false)}>
          <div className="modal-shell" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <header className="modal-header">
              <h2>Add Activity</h2>
              <button className="modal-close" onClick={() => setShowActivityModal(false)}>
                ✕
              </button>
            </header>
            <form onSubmit={handleAddActivity} style={{ padding: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Type
                </label>
                <select
                  className="filter-input"
                  value={activityForm.type}
                  onChange={e => setActivityForm({ ...activityForm, type: e.target.value as Activity['type'] })}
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
                  value={activityForm.title}
                  onChange={e => setActivityForm({ ...activityForm, title: e.target.value })}
                  style={{ width: '100%', color: '#111827' }}
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                  Description
                </label>
                <textarea
                  className="filter-input"
                  value={activityForm.description}
                  onChange={e => setActivityForm({ ...activityForm, description: e.target.value })}
                  style={{ width: '100%', minHeight: '80px', resize: 'vertical', color: '#111827' }}
                />
              </div>
              {activityForm.type === 'task' && (
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', fontWeight: 500 }}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    className="filter-input"
                    value={activityForm.dueDate}
                    onChange={e => setActivityForm({ ...activityForm, dueDate: e.target.value })}
                    style={{ width: '100%', color: '#111827' }}
                  />
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowActivityModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}


