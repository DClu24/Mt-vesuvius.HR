import React from 'react'
import { LeaveRequestsList } from '../components/LeaveRequestsList.jsx'

export const LeaveRequestPage = ({ requests, isHR, onUpdateStatus }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              {isHR ? 'All Leave Requests' : 'My Leave Requests'}
            </h2>
            <p className="text-teal-100 text-sm mt-1">
              {isHR
                ? 'Approve or decline staff time-off requests'
                : 'Track the status of your requests'}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30">
            Leave · Overview
          </span>
        </div>
      </div>
      <div className="p-6">
        <LeaveRequestsList
          requests={requests}
          isHR={isHR}
          onUpdateStatus={onUpdateStatus}
        />
      </div>
    </div>
  )
}

export default LeaveRequestPage
