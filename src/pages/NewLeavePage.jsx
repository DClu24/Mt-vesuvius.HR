import React from 'react'
import { LeaveRequestForm } from '../components/LeaveRequestForm.jsx'

export const NewLeavePage = ({ onSubmit }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Request Time Off</div>
          <div className="card-subtitle">
            Submit a leave request for HR to review and approve.
          </div>
        </div>
        <span className="card-badge">Leave · New Request</span>
      </div>
      <LeaveRequestForm onSubmit={onSubmit} />
    </div>
  )
}
