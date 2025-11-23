import { Contact, Company, Deal, Activity } from '../types'

const STORAGE_KEYS = {
  CONTACTS: 'crm_contacts',
  COMPANIES: 'crm_companies',
  DEALS: 'crm_deals',
  ACTIVITIES: 'crm_activities',
}

// Contacts
export const getContacts = (): Contact[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CONTACTS)
  return data ? JSON.parse(data) : []
}

export const saveContacts = (contacts: Contact[]): void => {
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts))
}

export const addContact = (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Contact => {
  const contacts = getContacts()
  const newContact: Contact = {
    ...contact,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  contacts.push(newContact)
  saveContacts(contacts)
  return newContact
}

export const updateContact = (id: string, updates: Partial<Contact>): Contact | null => {
  const contacts = getContacts()
  const index = contacts.findIndex(c => c.id === id)
  if (index === -1) return null
  contacts[index] = { ...contacts[index], ...updates, updatedAt: new Date().toISOString() }
  saveContacts(contacts)
  return contacts[index]
}

export const deleteContact = (id: string): boolean => {
  const contacts = getContacts()
  const filtered = contacts.filter(c => c.id !== id)
  if (filtered.length === contacts.length) return false
  saveContacts(filtered)
  return true
}

// Companies
export const getCompanies = (): Company[] => {
  const data = localStorage.getItem(STORAGE_KEYS.COMPANIES)
  return data ? JSON.parse(data) : []
}

export const saveCompanies = (companies: Company[]): void => {
  localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies))
}

export const addCompany = (company: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>): Company => {
  const companies = getCompanies()
  const newCompany: Company = {
    ...company,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  companies.push(newCompany)
  saveCompanies(companies)
  return newCompany
}

export const updateCompany = (id: string, updates: Partial<Company>): Company | null => {
  const companies = getCompanies()
  const index = companies.findIndex(c => c.id === id)
  if (index === -1) return null
  companies[index] = { ...companies[index], ...updates, updatedAt: new Date().toISOString() }
  saveCompanies(companies)
  return companies[index]
}

export const deleteCompany = (id: string): boolean => {
  const companies = getCompanies()
  const filtered = companies.filter(c => c.id !== id)
  if (filtered.length === companies.length) return false
  saveCompanies(filtered)
  return true
}

// Deals
export const getDeals = (): Deal[] => {
  const data = localStorage.getItem(STORAGE_KEYS.DEALS)
  return data ? JSON.parse(data) : []
}

export const saveDeals = (deals: Deal[]): void => {
  localStorage.setItem(STORAGE_KEYS.DEALS, JSON.stringify(deals))
}

export const addDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Deal => {
  const deals = getDeals()
  const newDeal: Deal = {
    ...deal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  deals.push(newDeal)
  saveDeals(deals)
  return newDeal
}

export const updateDeal = (id: string, updates: Partial<Deal>): Deal | null => {
  const deals = getDeals()
  const index = deals.findIndex(d => d.id === id)
  if (index === -1) return null
  deals[index] = { ...deals[index], ...updates, updatedAt: new Date().toISOString() }
  saveDeals(deals)
  return deals[index]
}

export const deleteDeal = (id: string): boolean => {
  const deals = getDeals()
  const filtered = deals.filter(d => d.id !== id)
  if (filtered.length === deals.length) return false
  saveDeals(filtered)
  return true
}

// Activities
export const getActivities = (): Activity[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ACTIVITIES)
  return data ? JSON.parse(data) : []
}

export const saveActivities = (activities: Activity[]): void => {
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities))
}

export const addActivity = (activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Activity => {
  const activities = getActivities()
  const newActivity: Activity = {
    ...activity,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  activities.push(newActivity)
  saveActivities(activities)
  return newActivity
}

export const updateActivity = (id: string, updates: Partial<Activity>): Activity | null => {
  const activities = getActivities()
  const index = activities.findIndex(a => a.id === id)
  if (index === -1) return null
  activities[index] = { ...activities[index], ...updates, updatedAt: new Date().toISOString() }
  saveActivities(activities)
  return activities[index]
}

export const deleteActivity = (id: string): boolean => {
  const activities = getActivities()
  const filtered = activities.filter(a => a.id !== id)
  if (filtered.length === activities.length) return false
  saveActivities(filtered)
  return true
}


