import React from 'react'
import { Link } from 'react-router-dom'
import { FindPeopleLayout } from './FindPeopleLayout'

export const FindPeoplePage: React.FC = () => {
  return (
    <div className="find-people-page">
      <div className="find-people-page-inner">
        <div className="find-people-page-header">
          <div className="find-people-brand">
            <div className="logo">Bitscale</div>
            <span className="page-breadcrumb">Find People</span>
          </div>
          <div className="find-people-header-actions">
            <Link to="/" className="btn-secondary as-link">
              ← Back to Dashboard
            </Link>
            <button className="btn-primary">Save Search</button>
          </div>
        </div>

        <FindPeopleLayout
          headerAction={
            <Link to="/" className="modal-close-link">
              ← My Dashboard
            </Link>
          }
        />
      </div>
    </div>
  )
}



