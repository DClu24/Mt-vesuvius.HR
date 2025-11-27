import React from 'react'
import { EmployeeForm } from '../components/EmployeeForm.jsx'

export const EmployeeProfilePage = ({ mode, initial, onSave, onCancel }) => {
  const isSelf = mode === 'self'

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">
            {isSelf ? 'My Profile' : initial ? 'Edit Employee' : 'Add Employee'}
          </div>
          <div className="card-subtitle">
            {isSelf
              ? 'Update the personal details HR keeps on file for you.'
              : initial
              ? "Update this employee's details."
              : 'Create a new employee profile, including login credentials.'}
          </div>
        </div>
        <span className="card-badge">
          {isSelf ? 'Employee · Profile' : 'HR · Employee Profiles'}
        </span>
      </div>
      <EmployeeForm
        initial={initial}
        onSave={onSave}
        onCancel={onCancel}
        hideRoleField={isSelf}
      />
    </div>
  )
}
