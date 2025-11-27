import React from 'react'

export const HRDashboardPage = ({ stats, setActiveView }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">HR Control Center</h2>
            <p className="text-indigo-100 text-sm mt-1">
              Overview of your Mount Vesuvius staff and leave requests
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30">
            HR Dashboard
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Staff Snapshot */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Staff Snapshot
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                <div className="text-xs text-blue-600 font-medium uppercase tracking-wide">Total Employees</div>
                <div className="text-3xl font-bold text-blue-900 mt-2">{stats.totalEmployees}</div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
                <div className="text-xs text-purple-600 font-medium uppercase tracking-wide">HR Admins</div>
                <div className="text-3xl font-bold text-purple-900 mt-2">{stats.totalHR}</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                Leave Request Status
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    Pending
                  </span>
                  <span className="text-lg font-bold text-gray-900">{stats.totalPending}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Approved
                  </span>
                  <span className="text-lg font-bold text-gray-900">{stats.totalApproved}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Denied
                  </span>
                  <span className="text-lg font-bold text-gray-900">{stats.totalDenied}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shortcuts */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Quick Actions
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={() => setActiveView('hr-directory')}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                View Employee Directory
              </button>
              
              <button
                onClick={() => setActiveView('hr-new-employee')}
                className="w-full bg-white border-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300 font-medium py-3 px-4 rounded-lg transition-all duration-200"
              >
                Add New Employee
              </button>
              
              <button
                onClick={() => setActiveView('leave-requests')}
                className="w-full bg-white border-2 border-teal-200 text-teal-700 hover:bg-teal-50 hover:border-teal-300 font-medium py-3 px-4 rounded-lg transition-all duration-200"
              >
                Review Leave Requests
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-blue-700">💡 Tip:</span> Keep your directory up to date, then encourage staff to submit all time-off requests through this portal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HRDashboardPage
