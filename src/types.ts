export interface Contact {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  jobTitle?: string
  company?: string
  companyId?: string
  linkedInUrl?: string
  location?: string
  notes?: string
  tags?: string[]
  createdAt: string
  updatedAt: string
}

export interface Company {
  id: string
  name: string
  website?: string
  industry?: string
  headcount?: string
  location?: string
  description?: string
  tags?: string[]
  createdAt: string
  updatedAt: string
}

export interface Deal {
  id: string
  title: string
  contactId?: string
  companyId?: string
  value: number
  currency: string
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost'
  probability: number
  expectedCloseDate?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Activity {
  id: string
  type: 'call' | 'email' | 'meeting' | 'note' | 'task'
  title: string
  description?: string
  contactId?: string
  companyId?: string
  dealId?: string
  dueDate?: string
  completed: boolean
  createdAt: string
  updatedAt: string
}


