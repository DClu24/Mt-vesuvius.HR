import React, { useEffect, useState } from 'react'

const baseState = {
  fullName: '',
  email: '',
  password: '',
  role: 'employee',
  department: '',
  position: '',
  startDate: '',
  phone: '',
  emergencyContact: '',
  notes: '',
}

export const EmployeeForm = ({ initial, onSave, onCancel, hideRoleField = false }) => {
  const [form, setForm] = useState(baseState)

  useEffect(() => {
    if (initial) {
      setForm({
        ...baseState,
        ...initial,
        password: '',
      })
    }
  }, [initial])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      fullName: form.fullName,
      email: form.email,
      password: form.password || initial?.password || 'changeme123',
      role: hideRoleField ? initial?.role || 'employee' : form.role,
      department: form.department,
      position: form.position,
      startDate: form.startDate,
      phone: form.phone,
      emergencyContact: form.emergencyContact,
      notes: form.notes,
    }
    onSave(payload)
  }

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="emp-fullName" className={labelClass}>Full name</label>
          <input
            id="emp-fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="emp-email" className={labelClass}>Work email</label>
          <input
            id="emp-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      {!hideRoleField && (
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="emp-role" className={labelClass}>Role</label>
            <select
              id="emp-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="employee">Employee</option>
              <option value="hr">HR admin</option>
            </select>
          </div>
          <div>
            <label htmlFor="emp-password" className={labelClass}>
              {initial ? 'Password (leave blank to keep current)' : 'Password'}
            </label>
            <input
              id="emp-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder={initial ? '••••••••' : 'Set a login password'}
              className={inputClass}
            />
          </div>
        </div>
      )}

      {hideRoleField && (
        <div>
          <label htmlFor="emp-password" className={labelClass}>
            {initial ? 'Password (leave blank to keep current)' : 'Password'}
          </label>
          <input
            id="emp-password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder={initial ? '••••••••' : 'Set a login password'}
            className={inputClass}
          />
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="emp-department" className={labelClass}>Department</label>
          <input
            id="emp-department"
            name="department"
            value={form.department}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="emp-position" className={labelClass}>Position</label>
          <input
            id="emp-position"
            name="position"
            value={form.position}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="emp-startDate" className={labelClass}>Start date</label>
          <input
            id="emp-startDate"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="emp-phone" className={labelClass}>Mobile phone</label>
          <input
            id="emp-phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="emp-emergency" className={labelClass}>Emergency contact</label>
        <input
          id="emp-emergency"
          name="emergencyContact"
          value={form.emergencyContact}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="emp-notes" className={labelClass}>Notes</label>
        <textarea
          id="emp-notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows="3"
          className={inputClass}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-sm"
        >
          {initial ? 'Save changes' : 'Create employee'}
        </button>
        {onCancel && (
          <button
            type="button"
            className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default EmployeeForm
