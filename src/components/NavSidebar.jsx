import React from 'react'

export const NavSidebar = ({ activeView, setActiveView, currentUser, can, onLogout }) => {
  const isHR = can.isHR
  const isEmployee = can.isEmployee

  const handleNav = (view) => setActiveView(view)

  const NavButton = ({ view, children, active }) => (
    <button
      onClick={() => handleNav(view)}
      className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
        active
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {children}
    </button>
  )

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col overflow-y-auto">
      <div className="flex-1 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
            Navigation
          </h3>

          {!currentUser && (
            <div className="space-y-1">
              <NavButton view="login" active={activeView === 'login'}>
                Sign in
              </NavButton>
              <NavButton view="signup" active={activeView === 'signup'}>
                Employee sign up
              </NavButton>
            </div>
          )}

          {isEmployee && (
            <div className="space-y-1">
              <NavButton view="employee-dashboard" active={activeView === 'employee-dashboard'}>
                My dashboard
              </NavButton>
              <NavButton view="my-profile" active={activeView === 'my-profile'}>
                My profile
              </NavButton>
              <NavButton view="leave-new" active={activeView === 'leave-new'}>
                Request time off
              </NavButton>
              <NavButton view="leave-requests" active={activeView === 'leave-requests'}>
                My leave requests
              </NavButton>
            </div>
          )}

          {isHR && (
            <div className="space-y-1">
              <NavButton view="hr-dashboard" active={activeView === 'hr-dashboard'}>
                HR dashboard
              </NavButton>
              <NavButton view="hr-directory" active={activeView === 'hr-directory'}>
                Employee directory
              </NavButton>
              <NavButton view="hr-new-employee" active={activeView === 'hr-new-employee'}>
                Add employee
              </NavButton>
              <NavButton view="leave-requests" active={activeView === 'leave-requests'}>
                All leave requests
              </NavButton>
            </div>
          )}
        </div>
      </div>

      {currentUser && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={onLogout}
            className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
          >
            Sign out
          </button>
        </div>
      )}
    </aside>
  )
}

export default NavSidebar
