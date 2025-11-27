import React from 'react'
import { EmployeeList } from '../components/EmployeeList.jsx'

export const EmployeeDirectoryPage = ({ employees, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Employee Directory</h2>
            <p className="text-purple-100 text-sm mt-1">
              View and manage active staff at Mount Vesuvius
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30">
            HR · Employee Profiles
          </span>
        </div>
      </div>
      <div className="p-6">
        <EmployeeList employees={employees} onEdit={onEdit} onDelete={onDelete} />
      </div>
    </div>
  )
}

export default EmployeeDirectoryPage
