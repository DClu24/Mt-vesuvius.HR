import React, { useMemo, useState } from 'react'

export const EmployeeList = ({ employees, onEdit, onDelete }) => {
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return employees.filter((e) => {
      if (filterRole !== 'all' && e.role !== filterRole) return false
      if (!q) return true
      return (
        e.fullName.toLowerCase().includes(q) ||
        (e.email && e.email.toLowerCase().includes(q)) ||
        (e.department && e.department.toLowerCase().includes(q))
      )
    })
  }, [employees, search, filterRole])

  return (
    <div className="space-y-6">
      {/* Filters and Summary */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
            Directory Filters
          </h3>
          <div className="flex gap-3">
            <input
              type="search"
              placeholder="Search by name, email or department"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition text-sm"
            />
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition text-sm bg-white"
            >
              <option value="all">All roles</option>
              <option value="hr">HR only</option>
              <option value="employee">Employees</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
            Summary
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div className="text-xs text-gray-500 font-medium">Total</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{employees.length}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div className="text-xs text-gray-500 font-medium">HR</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">
                {employees.filter((e) => e.role === 'hr').length}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div className="text-xs text-gray-500 font-medium">Employees</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">
                {employees.filter((e) => e.role === 'employee').length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-gray-200">
          No employees match your filters. Try clearing the search or role filter.
        </div>
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Position
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-900">{e.fullName}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{e.email}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      e.role === 'hr' 
                        ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                        : 'bg-blue-100 text-blue-700 border border-blue-200'
                    }`}>
                      {e.role === 'hr' ? 'HR Admin' : 'Employee'}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700">
                    {e.department || '—'}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700">
                    {e.position || '—'}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700">
                    {e.startDate || '—'}
                  </td>
                  <td className="px-4 py-4 text-xs text-gray-500">
                    {e.phone || 'No phone on file'}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit(e)}
                        className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors duration-150"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(e.id)}
                        className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors duration-150"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default EmployeeList
