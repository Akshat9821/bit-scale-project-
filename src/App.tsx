import React, { useState } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import { Dashboard } from './Dashboard'
import { FindPeopleModal } from './FindPeopleModal'
import { FindPeoplePage } from './FindPeoplePage'
import { ContactsPage } from './ContactsPage'
import { ContactDetailPage } from './ContactDetailPage'
import { CompaniesPage } from './CompaniesPage'
import { DealsPage } from './DealsPage'
import { ActivitiesPage } from './ActivitiesPage'

export const App: React.FC = () => {
  const [isFindPeopleOpen, setIsFindPeopleOpen] = useState(false)

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app-root">
            <Dashboard onOpenFindPeople={() => setIsFindPeopleOpen(true)} />
            <FindPeopleModal open={isFindPeopleOpen} onClose={() => setIsFindPeopleOpen(false)} />
          </div>
        }
      />
      <Route path="/find-people" element={<FindPeoplePage />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="/contacts/:id" element={<ContactDetailPage />} />
      <Route path="/companies" element={<CompaniesPage />} />
      <Route path="/deals" element={<DealsPage />} />
      <Route path="/activities" element={<ActivitiesPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}


