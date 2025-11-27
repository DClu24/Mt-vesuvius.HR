import React from 'react'

export const LeaveRequestsList = ({ requests, isHR, onUpdateStatus }) => {
  if (!requests || requests.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-gray-200">
        No leave requests yet. Once employees submit requests, they will appear here.
      </div>
    )
  }

  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-700 border border-green-200'
      case 'denied':
        return 'bg-red-100 text-red-700 border border-red-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200'
    }
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Employee
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Dept.
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Dates
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Notes
              </th>
              {isHR && (
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requests.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4">
                  <div className="font-medium text-gray-900">{r.employeeName}</div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">
                  {r.department}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200 capitalize">
                    {r.type}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <span>{r.startDate}</span>
                    <span className="text-gray-400">→</span>
                    <span>{r.endDate}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusStyles(r.status)}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-500 max-w-xs truncate">
                  {r.notes || '—'}
                </td>
                {isHR && (
                  <td className="px-4 py-4 text-right">
                    {r.status.toLowerCase() === 'pending' ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onUpdateStatus(r.id, 'approved')}
                          className="px-3 py-1.5 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors duration-150"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => onUpdateStatus(r.id, 'denied')}
                          className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors duration-150"
                        >
                          Deny
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400 italic">
                        {r.status === 'approved' ? 'Approved' : 'Denied'}
                      </span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p className="text-sm text-gray-500 text-center">
        Decisions are visible immediately to employees in their dashboards.
      </p>
    </div>
  )
}

export default LeaveRequestsList
