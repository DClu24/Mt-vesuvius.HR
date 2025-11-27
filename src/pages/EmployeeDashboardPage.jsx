import React from 'react'

export const EmployeeDashboardPage = ({ leaveRequests, setActiveView }) => {
  const upcoming = leaveRequests.slice(0, 5)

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
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Your Mount Vesuvius Profile</h2>
            <p className="text-blue-100 text-sm mt-1">
              Manage your details and request time off from HR
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30">
            Employee Dashboard
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Upcoming Leave */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Your Upcoming Leave
            </h3>
            
            {upcoming.length === 0 ? (
              <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-4xl mb-3">📅</div>
                <p className="text-sm">
                  You have no leave requests yet. Use the{' '}
                  <button
                    onClick={() => setActiveView('leave-new')}
                    className="text-blue-600 hover:text-blue-700 font-semibold underline"
                  >
                    Request time off
                  </button>{' '}
                  tab to get started.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden border border-gray-200 rounded-lg">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Dates
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {upcoming.map((r) => (
                      <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200 capitalize">
                            {r.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          <div className="flex items-center gap-1">
                            <span>{r.startDate}</span>
                            <span className="text-gray-400">→</span>
                            <span>{r.endDate}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusStyles(r.status)}`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Next Actions */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Quick Actions
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={() => setActiveView('leave-new')}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Request Time Off
              </button>
              
              <button
                onClick={() => setActiveView('my-profile')}
                className="w-full bg-white border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 font-medium py-3 px-4 rounded-lg transition-all duration-200"
              >
                Update My Profile
              </button>

              <button
                onClick={() => setActiveView('leave-requests')}
                className="w-full bg-white border-2 border-teal-200 text-teal-700 hover:bg-teal-50 hover:border-teal-300 font-medium py-3 px-4 rounded-lg transition-all duration-200"
              >
                View All My Requests
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-amber-700">⛷️ Reminder:</span> Keep your contact and emergency info current so patrol and HR can reach you on busy powder days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboardPage
