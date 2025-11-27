import React from 'react'
import { SignupForm } from '../components/SignupForm.jsx'

export const SignupPage = ({ authError, onSignup }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 text-white">
          <h1 className="text-2xl font-bold">Employee Registration & Signup</h1>
          <p className="text-green-100 text-sm mt-1">
            Create your employee profile so HR can approve and manage your access.
          </p>
        </div>

        {authError && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
            {authError}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 p-6">
          <section className="md:col-span-2">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              New employee registration
            </h3>
            <SignupForm onSignup={onSignup} />
          </section>
          <section>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              Why sign up?
            </h3>
            <p className="text-gray-600 text-sm">
              Your profile keeps HR, ski patrol and managers aligned on contact info, shifts and
              emergency details during busy storm cycles and holiday weekends.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default SignupPage

