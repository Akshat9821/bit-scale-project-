import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { getContacts, getCompanies, getDeals, getActivities } from './utils/storage'

interface DashboardProps {
  onOpenFindPeople: () => void
}

export const Dashboard: React.FC<DashboardProps> = ({ onOpenFindPeople }) => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    contacts: 0,
    companies: 0,
    deals: 0,
    activities: 0,
    totalDealValue: 0,
    pendingTasks: 0,
  })

  useEffect(() => {
    const contacts = getContacts()
    const companies = getCompanies()
    const deals = getDeals()
    const activities = getActivities()
    
    setStats({
      contacts: contacts.length,
      companies: companies.length,
      deals: deals.length,
      activities: activities.length,
      totalDealValue: deals.reduce((sum, d) => sum + d.value, 0),
      pendingTasks: activities.filter(a => !a.completed && a.type === 'task').length,
    })
  }, [])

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
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            My Dashboard
          </NavLink>
          <NavLink to="/find-people" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Find People
          </NavLink>
          <div className="sidebar-section-label">CRM</div>
          <NavLink to="/contacts" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Contacts
          </NavLink>
          <NavLink to="/companies" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Companies
          </NavLink>
          <NavLink to="/deals" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Deals
          </NavLink>
          <NavLink to="/activities" className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
            Activities
          </NavLink>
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
          <div className="top-bar-left">dashboard</div>
          <div className="top-bar-right">
            <div className="credits-badge">
              <span>450000 / 550000</span>
            </div>
            <div className="plan-badge">Booster Plan</div>
            <div className="top-avatar-group">
              <div className="avatar-circle small">T</div>
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div className="welcome-header">
            <div>
              <h1>Welcome back, Tim!</h1>
              <p>Here&apos;s your daily scoop on Bitscale!</p>
            </div>
            <div className="welcome-cta-row">
              <button className="btn-secondary" onClick={onOpenFindPeople}>
                Find People
              </button>
              <button className="btn-secondary" onClick={() => navigate('/companies')}>
                Companies
              </button>
              <button className="btn-primary" onClick={() => navigate('/contacts')}>
                + New Contact
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '16px' }}>
            <div className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('/contacts')}>
              <div className="card-title">Contacts</div>
              <div style={{ fontSize: '28px', fontWeight: 600 }}>{stats.contacts}</div>
            </div>
            <div className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('/companies')}>
              <div className="card-title">Companies</div>
              <div style={{ fontSize: '28px', fontWeight: 600 }}>{stats.companies}</div>
            </div>
            <div className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('/deals')}>
              <div className="card-title">Deals</div>
              <div style={{ fontSize: '28px', fontWeight: 600 }}>{stats.deals}</div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                ${stats.totalDealValue.toLocaleString()} pipeline
              </div>
            </div>
            <div className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('/activities')}>
              <div className="card-title">Activities</div>
              <div style={{ fontSize: '28px', fontWeight: 600 }}>{stats.activities}</div>
              {stats.pendingTasks > 0 && (
                <div style={{ fontSize: '12px', color: '#f59e0b', marginTop: '4px' }}>
                  {stats.pendingTasks} pending tasks
                </div>
              )}
            </div>
          </div>

          <div className="welcome-cards">
            <div className="card latest-card">
              <div className="card-title">Quick Actions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                <button className="btn-secondary" style={{ width: '100%', textAlign: 'left' }} onClick={() => navigate('/contacts')}>
                  Manage Contacts
                </button>
                <button className="btn-secondary" style={{ width: '100%', textAlign: 'left' }} onClick={() => navigate('/deals')}>
                  View Deals Pipeline
                </button>
                <button className="btn-secondary" style={{ width: '100%', textAlign: 'left' }} onClick={() => navigate('/activities')}>
                  Track Activities
                </button>
              </div>
            </div>

            <div className="card demo-card">
              <div className="card-title">Complete product demo</div>
              <div className="card-subtitle">92% of users nailed BitScale after this walkthrough</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '75%' }} />
              </div>
              <div className="demo-steps">
                <span>Create your data list</span>
                <span>Connect an integration</span>
                <span>Learn about BitAgent</span>
                <span>Customise waterfall providers</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grids-section">
          <div className="tabs-row">
            <button className="tab active">My Grids</button>
            <button className="tab">Starred</button>
          </div>
          <div className="grids-toolbar">
            <div className="search-input">
              <span className="search-placeholder">Search grids and workbooks...</span>
            </div>
            <button className="icon-button">
              <span>☰</span>
            </button>
          </div>

          <div className="grids-table">
            <div className="table-header">
              <div className="col-name">Name</div>
              <div className="col-edited-by">Edited by</div>
              <div className="col-last-edited">Last edited</div>
              <div className="col-actions">Actions</div>
            </div>
            {[
              'Workbook - Testing design ideas for grid and workbook',
              'LinkedIn',
              'Sales nav',
              'find company',
              'import csv',
              'Find people',
              'Google maps',
              'google search results',
              'factors',
              'Hubspot List - 10 (05 Aug 25)',
            ].map((name, index) => (
              <div className="table-row" key={name}>
                <div className="col-name">
                  <span className="row-icon">★</span>
                  <span>{name}</span>
                </div>
                <div className="col-edited-by">
                  <div className="avatar-circle small">J</div>
                  <span>Sam Taylor</span>
                </div>
                <div className="col-last-edited">06 Aug, 2025</div>
                <div className="col-actions">⋯</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}


