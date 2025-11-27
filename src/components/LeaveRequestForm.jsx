import React, { useState } from 'react'

export const LeaveRequestForm = ({ onSubmit, employeeId }) => {
  const [form, setForm] = useState({
    leaveType: 'vacation',
    startDate: '',
    endDate: '',
    reason: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.startDate && form.endDate && new Date(form.endDate) >= new Date(form.startDate)) {
      onSubmit({ ...form, employeeId })
      setForm({
        leaveType: 'vacation',
        startDate: '',
        endDate: '',
        reason: '',
      })
    } else {
      alert('Invalid date range')
    }
  }

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="leave-type" className={labelClass}>Leave type</label>
          <select
            id="leave-type"
            name="leaveType"
            value={form.leaveType}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="vacation">Vacation</option>
            <option value="sick">Sick leave</option>
            <option value="personal">Personal</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="md:col-span-1" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="leave-start" className={labelClass}>Start date</label>
          <input
            id="leave-start"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="leave-end" className={labelClass}>End date</label>
          <input
            id="leave-end"
            name="endDate"
            type="date"
            value={form.endDate}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="leave-reason" className={labelClass}>Reason</label>
        <textarea
          id="leave-reason"
          name="reason"
          value={form.reason}
          onChange={handleChange}
          rows="4"
          placeholder="Please explain the reason for your leave request..."
          className={inputClass}
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-200 shadow-sm"
        >
          Submit request
        </button>
      </div>
    </form>
  )
}

export default LeaveRequestForm
