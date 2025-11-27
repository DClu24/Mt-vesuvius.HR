import React, { useEffect, useMemo, useState } from 'react'
import seedEmployees from './data/employees.json'
import { NavSidebar } from './components/NavSidebar.jsx'
import logo from './assets/MVSki.png'

// Pages
import { LoginPage } from './pages/LoginPage.jsx'
import { SignupPage } from './pages/SignupPage.jsx'
import { HRDashboardPage } from './pages/HRDashboardPage.jsx'
import { EmployeeDashboardPage } from './pages/EmployeeDashboardPage.jsx'
import { EmployeeDirectoryPage } from './pages/EmployeeDirectoryPage.jsx'
import { EmployeeProfilePage } from './pages/EmployeeProfilePage.jsx'
import { NewLeavePage } from './pages/NewLeavePage.jsx'
import { LeaveRequestPage } from './pages/LeaveRequestPage.jsx'

const STORAGE_KEYS = {
  employees: 'mv-hr-employees',
  leaveRequests: 'mv-hr-leave-requests',
  currentUser: 'mv-hr-current-user',
}

function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

const App = () => {
  const [employees, setEmployees] = useState(() =>
    loadFromStorage(STORAGE_KEYS.employees, seedEmployees),
  )
  const [leaveRequests, setLeaveRequests] = useState(() =>
    loadFromStorage(STORAGE_KEYS.leaveRequests, []),
  )
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.currentUser, null),
  )
  const [activeView, setActiveView] = useState(() => {
    if (!currentUser) return 'login'
    return currentUser.role === 'hr' ? 'hr-dashboard' : 'employee-dashboard'
  })
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [authError, setAuthError] = useState('')
  const [infoBannerSeen, setInfoBannerSeen] = useState(false)

  // persistence
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.employees, employees)
  }, [employees])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.leaveRequests, leaveRequests)
  }, [leaveRequests])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.currentUser, currentUser)
  }, [currentUser])

  useEffect(() => {
    if (!currentUser) {
      setActiveView('login')
      return
    }
    if (currentUser.role === 'hr') {
      if (activeView === 'login' || activeView === 'signup') {
        setActiveView('hr-dashboard')
      }
    } else {
      if (activeView === 'login' || activeView === 'signup') {
        setActiveView('employee-dashboard')
      }
    }
  }, [currentUser])

  const stats = useMemo(() => {
    const totalEmployees = employees.length
    const totalHR = employees.filter((e) => e.role === 'hr').length
    const totalPending = leaveRequests.filter((r) => r.status === 'pending').length
    const totalApproved = leaveRequests.filter((r) => r.status === 'approved').length
    const totalDenied = leaveRequests.filter((r) => r.status === 'denied').length
    return { totalEmployees, totalHR, totalPending, totalApproved, totalDenied }
  }, [employees, leaveRequests])

  const filteredLeaveRequests = useMemo(() => {
    if (!currentUser) return []
    if (currentUser.role === 'hr') return leaveRequests
    return leaveRequests.filter((r) => r.employeeId === currentUser.id)
  }, [currentUser, leaveRequests])

  // auth
  const handleLogin = (email, password) => {
    setAuthError('')
    const match = employees.find((e) => e.email.toLowerCase() === email.toLowerCase())
    if (!match || match.password !== password) {
      setAuthError('Invalid email or password. Please try again.')
      return
    }
    setCurrentUser({
      id: match.id,
      name: match.fullName,
      role: match.role,
      email: match.email,
    })
    setActiveView(match.role === 'hr' ? 'hr-dashboard' : 'employee-dashboard')
  }

  const handleSignup = (formData) => {
    setAuthError('')
    const exists = employees.find(
      (e) => e.email.toLowerCase() === formData.email.toLowerCase(),
    )
    if (exists) {
      setAuthError('An account with this email already exists.')
      return
    }
    const newEmployee = {
      id: crypto.randomUUID(),
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      department: formData.department,
      position: formData.position,
      startDate: formData.startDate,
      phone: formData.phone,
      emergencyContact: formData.emergencyContact,
      notes: formData.notes,
    }
    setEmployees((prev) => [...prev, newEmployee])
    const user = {
      id: newEmployee.id,
      name: newEmployee.fullName,
      role: newEmployee.role,
      email: newEmployee.email,
    }
    setCurrentUser(user)
    setActiveView(user.role === 'hr' ? 'hr-dashboard' : 'employee-dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setEditingEmployee(null)
    setAuthError('')
    setActiveView('login')
  }

  // employee management
  const handleSaveEmployee = (employeeData) => {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((e) => (e.id === editingEmployee.id ? { ...editingEmployee, ...employeeData } : e)),
      )
      setEditingEmployee(null)
    } else {
      const newEmployee = {
        id: crypto.randomUUID(),
        ...employeeData,
      }
      setEmployees((prev) => [...prev, newEmployee])
    }
    setActiveView('hr-directory')
  }

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee)
    setActiveView('hr-new-employee')
  }

  const handleDeleteEmployee = (id) => {
    if (!window.confirm('Remove this employee from the directory?')) return
    setEmployees((prev) => prev.filter((e) => e.id !== id))
    setLeaveRequests((prev) => prev.filter((r) => r.employeeId !== id))
  }

  // leave
  const handleSubmitLeaveRequest = (form) => {
    if (!currentUser) return
    const employee = employees.find((e) => e.id === currentUser.id)
    const newRequest = {
      id: crypto.randomUUID(),
      employeeId: currentUser.id,
      employeeName: employee?.fullName || currentUser.name,
      department: employee?.department || 'N/A',
      type: form.type,
      startDate: form.startDate,
      endDate: form.endDate,
      notes: form.notes,
      createdAt: new Date().toISOString(),
      status: 'pending',
    }
    setLeaveRequests((prev) => [newRequest, ...prev])
    setActiveView('leave-requests')
  }

  const handleUpdateLeaveStatus = (id, status) => {
    setLeaveRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  const can = {
    isHR: currentUser?.role === 'hr',
    isEmployee: currentUser?.role === 'employee',
  }

  const showAuthViews = !currentUser && (activeView === 'login' || activeView === 'signup')

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-gray-50 to-blue-100">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <header className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="Mount Vesuvius Ski Resort Logo" 
                className="h-12 w-auto object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-white">Mount Vesuvius HR Portal</h1>
                <p className="text-sm text-blue-100">Ski Patrol · Lodge · Lifts · HR</p>
              </div>
            </div>
            <div className="text-right">
              {currentUser ? (
                <>
                  <div className="text-sm text-blue-50">
                    Signed in as <span className="font-semibold text-white">{currentUser.name}</span>
                  </div>
                  <div className="text-xs text-blue-100 mt-1">
                    Role:{' '}
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-xs font-medium border border-white/30">
                      {currentUser.role === 'hr' ? 'HR Admin' : 'Employee'}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-sm text-blue-100">Welcome to HR at Mount Vesuvius</div>
                  <div className="text-xs text-blue-200 mt-1">
                    <span className="px-2 py-1 rounded bg-white/10 text-white border border-white/20">
                      Tip: Demo HR login is <span className="font-semibold">hr@vesuvius.com</span> / password123
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <NavSidebar
            activeView={activeView}
            setActiveView={setActiveView}
            currentUser={currentUser}
            can={can}
            onLogout={handleLogout}
          />

          <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {showAuthViews && (
            <>
              {activeView === 'login' && (
                <LoginPage
                  authError={authError}
                  stats={stats}
                  onLogin={handleLogin}
                />
              )}
              {activeView === 'signup' && (
                <SignupPage authError={authError} onSignup={handleSignup} />
              )}
            </>
          )}

          {currentUser && !infoBannerSeen && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start justify-between gap-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-blue-700">Quick tip:</span> HR can manage the full directory and approve
                leave; employees can update their profile and submit time-off requests.
              </p>
              <button
                className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors font-medium"
                onClick={() => setInfoBannerSeen(true)}
              >
                Dismiss
              </button>
            </div>
          )}

          {currentUser && (
            <>
              {activeView === 'hr-dashboard' && can.isHR && (
                <HRDashboardPage stats={stats} setActiveView={setActiveView} />
              )}

              {activeView === 'employee-dashboard' && can.isEmployee && (
                <EmployeeDashboardPage
                  leaveRequests={filteredLeaveRequests}
                  setActiveView={setActiveView}
                />
              )}

              {activeView === 'hr-directory' && can.isHR && (
                <EmployeeDirectoryPage
                  employees={employees}
                  onEdit={handleEditEmployee}
                  onDelete={handleDeleteEmployee}
                />
              )}

              {activeView === 'hr-new-employee' && can.isHR && (
                <EmployeeProfilePage
                  mode="hr-edit"
                  initial={editingEmployee}
                  onSave={handleSaveEmployee}
                  onCancel={() => {
                    setEditingEmployee(null)
                    setActiveView('hr-directory')
                  }}
                />
              )}

              {activeView === 'my-profile' && (
                <EmployeeProfilePage
                  mode="self"
                  initial={employees.find((e) => e.id === currentUser.id)}
                  onSave={(data) => {
                    setEmployees((prev) =>
                      prev.map((e) =>
                        e.id === currentUser.id ? { ...e, ...data } : e,
                      ),
                    )
                  }}
                />
              )}

              {activeView === 'leave-new' && (
                <NewLeavePage onSubmit={handleSubmitLeaveRequest} />
              )}

              {activeView === 'leave-requests' && (
                <LeaveRequestPage
                  requests={filteredLeaveRequests}
                  isHR={can.isHR}
                  onUpdateStatus={handleUpdateLeaveStatus}
                />
              )}
            </>
          )}
        </main>
        </div>
      </div>
    </div>
  )
}

export default App
