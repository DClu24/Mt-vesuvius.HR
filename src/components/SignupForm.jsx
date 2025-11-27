import React, { useState } from 'react'

const initialState = {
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

export const SignupForm = ({ onSignup }) => {
  const [form, setForm] = useState(initialState)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSignup(form)
  }

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className={labelClass}>Full name</label>
          <input
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            placeholder="First Last"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Work email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@vesuvius.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>Role</label>
          <select id="role" name="role" value={form.role} onChange={handleChange} className={inputClass}>
            <option value="employee">Employee</option>
            <option value="hr">HR</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="department" className={labelClass}>Department</label>
          <input
            id="department"
            name="department"
            value={form.department}
            onChange={handleChange}
            placeholder="Lifts, Patrol, Lodge, Rentals…"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="position" className={labelClass}>Position</label>
          <input
            id="position"
            name="position"
            value={form.position}
            onChange={handleChange}
            placeholder="Lift Operator, Bartender, Patrol…"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className={labelClass}>Start date</label>
          <input
            id="startDate"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Mobile phone</label>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="emergencyContact" className={labelClass}>Emergency contact</label>
        <input
          id="emergencyContact"
          name="emergencyContact"
          value={form.emergencyContact}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>Notes</label>
        <textarea
          id="notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Allergies, special training, preferred shifts…"
          rows="3"
          className={inputClass}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-sm"
        >
          Complete registration
        </button>
      </div>
    </form>
  )
}

export default SignupForm
