import React from 'react'
import { FindPeopleLayout } from './FindPeopleLayout'

interface FindPeopleModalProps {
  open: boolean
  onClose: () => void
}

export const FindPeopleModal: React.FC<FindPeopleModalProps> = ({ open, onClose }) => {
  if (!open) return null

  return (
    <div className="modal-backdrop">
      <FindPeopleLayout
        headerAction={
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        }
      />
    </div>
  )
}


