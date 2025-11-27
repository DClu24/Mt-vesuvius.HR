import React from 'react'
import { LoginForm } from '../components/LoginForm.jsx'

export const LoginPage = ({ authError, stats, onLogin }) => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
          <h1 className="text-2xl font-bold">Sign in to HR</h1>
          <p className="text-blue-100 text-sm mt-1">
            HR and employees can access their Mount Vesuvius account here.
          </p>
        </div>

        {authError && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
            {authError}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8 p-6">
          <section>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              Sign in
            </h3>
            <LoginForm onLogin={onLogin} />
            <p className="text-sm text-gray-500 mt-4">
              Use the demo HR account (hr@vesuvius.com / password123) or sign up as a new
              employee from the navigation.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              At a glance
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              The Mount Vesuvius HR portal keeps your ski area organized: staff profiles, time
              off requests, and HR tools for lifts, rentals and lodge operations.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Employees</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-500 mb-1">HR admins</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalHR}</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Open leave</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalPending}</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
