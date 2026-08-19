import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'

function Login() {
  const [selectedRole, setSelectedRole] = useState('')
  const navigate = useNavigate()

  const roles = [
    {
      name: 'Call Taker',
      description: 'Emergency call intake',
    },
    {
      name: 'Dispatcher',
      description: 'Dispatch and unit coordination',
    },
    {
      name: 'Paramedic',
      description: 'Field operations',
    },
    {
      name: 'Operations Supervisor',
      description: 'Operations monitoring',
    },
    {
      name: 'Hospital',
      description: 'Hospital coordination',
    },
    {
      name: 'Fleet',
      description: 'Fleet management',
    },
    {
      name: 'Admin',
      description: 'System administration',
    },
  ]

  const handleContinue = () => {
    if (!selectedRole) return

    localStorage.setItem('ems_role', selectedRole)

    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-600 mb-4">
            <span className="text-2xl font-bold text-white">
              EMS
            </span>
          </div>

          <h1 className="text-4xl font-bold text-white">
            EMS CAD
          </h1>

          <p className="mt-2 text-slate-400">
            Emergency Medical Services
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">

          <h2 className="text-xl font-semibold text-white text-center">
            Select Demo Role
          </h2>

          <p className="text-sm text-slate-400 text-center mt-2 mb-6">
            Choose a role to enter the CAD system
          </p>

          {/* Roles */}
          <div className="space-y-3">

            {roles.map((role) => {
              const isSelected = selectedRole === role.name

              return (
                <button
                  key={role.name}
                  onClick={() => setSelectedRole(role.name)}
                  className={`w-full p-4 rounded-xl border text-left transition ${
                    isSelected
                      ? 'bg-red-600/20 border-red-500'
                      : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <div
                    className={`font-medium ${
                      isSelected
                        ? 'text-red-400'
                        : 'text-white'
                    }`}
                  >
                    {role.name}
                  </div>

                  <div className="text-xs text-slate-400 mt-1">
                    {role.description}
                  </div>
                </button>
              )
            })}

          </div>

          {/* Continue */}
          <button
            onClick={handleContinue}
            disabled={!selectedRole}
            className={`w-full mt-6 py-3 rounded-xl font-semibold transition ${
              selectedRole
                ? 'bg-red-600 hover:bg-red-500 text-white'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            Continue
          </button>

        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          EMS Computer-Aided Dispatch System
        </p>

      </div>
    </div>
  )
}


/* =========================
   Dashboard
========================= */
function Dashboard() {
  const role = localStorage.getItem('ems_role')

  const incidents = [
    {
      id: 'INC-001',
      priority: 'CRITICAL',
      location: 'Downtown',
      status: 'Dispatching',
      unit: 'AMB-07',
    },
    {
      id: 'INC-002',
      priority: 'HIGH',
      location: 'Zone 03',
      status: 'En Route',
      unit: 'AMB-12',
    },
    {
      id: 'INC-003',
      priority: 'MEDIUM',
      location: 'Zone 05',
      status: 'On Scene',
      unit: 'AMB-04',
    },
    {
      id: 'INC-004',
      priority: 'LOW',
      location: 'Zone 02',
      status: 'Pending',
      unit: '—',
    },
  ]

  const units = [
    {
      id: 'AMB-01',
      type: 'Critical Care',
      status: 'Available',
    },
    {
      id: 'AMB-02',
      type: 'General Emergency',
      status: 'En Route',
    },
    {
      id: 'AMB-03',
      type: 'General Emergency',
      status: 'On Scene',
    },
    {
      id: 'AMB-04',
      type: 'Critical Care',
      status: 'Transporting',
    },
    {
      id: 'AMB-05',
      type: 'General Emergency',
      status: 'Available',
    },
  ]

  return (
    <AppShell>

      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold">
              Dispatcher Dashboard
            </h2>

            <p className="text-slate-400 mt-1">
              Monitor emergency incidents and response units.
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              Current Role
            </p>

            <p className="text-sm font-medium text-red-400">
              {role}
            </p>
          </div>

        </div>
      </div>


      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Active Incidents
          </p>

          <p className="text-3xl font-bold mt-2">
            12
          </p>

          <p className="text-xs text-red-400 mt-2">
            3 critical
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Pending Calls
          </p>

          <p className="text-3xl font-bold mt-2">
            5
          </p>

          <p className="text-xs text-yellow-400 mt-2">
            Awaiting dispatch
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Available Units
          </p>

          <p className="text-3xl font-bold mt-2">
            8
          </p>

          <p className="text-xs text-green-400 mt-2">
            Ready for dispatch
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Units On Scene
          </p>

          <p className="text-3xl font-bold mt-2">
            4
          </p>

          <p className="text-xs text-blue-400 mt-2">
            Active response
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <p className="text-sm text-slate-400">
            Critical
          </p>

          <p className="text-3xl font-bold mt-2 text-red-400">
            3
          </p>

          <p className="text-xs text-slate-500 mt-2">
            Immediate attention
          </p>
        </div>

      </div>


      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Incidents */}
        <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

          <div className="p-5 border-b border-slate-800 flex items-center justify-between">

            <div>
              <h3 className="font-semibold">
                Active Incidents
              </h3>

              <p className="text-xs text-slate-400 mt-1">
                Current emergency incidents requiring attention
              </p>
            </div>

            <button className="text-sm text-red-400 hover:text-red-300">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="bg-slate-950/50">

                <tr className="text-left text-slate-400">

                  <th className="px-5 py-3 font-medium">
                    Incident
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Priority
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Location
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Status
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Unit
                  </th>

                </tr>

              </thead>

              <tbody>

                {incidents.map((incident) => (

                  <tr
                    key={incident.id}
                    className="border-t border-slate-800 hover:bg-slate-800/50"
                  >

                    <td className="px-5 py-4 font-medium">
                      {incident.id}
                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          incident.priority === 'CRITICAL'
                            ? 'bg-red-500/10 text-red-400'
                            : incident.priority === 'HIGH'
                            ? 'bg-orange-500/10 text-orange-400'
                            : incident.priority === 'MEDIUM'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {incident.priority}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-slate-300">
                      {incident.location}
                    </td>

                    <td className="px-5 py-4 text-slate-300">
                      {incident.status}
                    </td>

                    <td className="px-5 py-4 text-slate-400">
                      {incident.unit}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>


        {/* Units */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

          <div className="p-5 border-b border-slate-800">

            <h3 className="font-semibold">
              Unit Status
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Current ambulance availability
            </p>

          </div>

          <div className="divide-y divide-slate-800">

            {units.map((unit) => (

              <div
                key={unit.id}
                className="p-4 flex items-center justify-between"
              >

                <div>

                  <p className="text-sm font-medium">
                    {unit.id}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {unit.type}
                  </p>

                </div>

                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    unit.status === 'Available'
                      ? 'bg-green-500/10 text-green-400'
                      : unit.status === 'En Route'
                      ? 'bg-blue-500/10 text-blue-400'
                      : unit.status === 'On Scene'
                      ? 'bg-yellow-500/10 text-yellow-400'
                      : 'bg-purple-500/10 text-purple-400'
                  }`}
                >
                  {unit.status}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>


      {/* Operations Map */}
      <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-slate-800">

          <h3 className="font-semibold">
            Live Operations Map
          </h3>

          <p className="text-xs text-slate-400 mt-1">
            Real-time incidents and ambulance locations
          </p>

        </div>

        <div className="h-72 bg-slate-950 flex items-center justify-center">

          <div className="text-center">

            <div className="text-5xl mb-3">
              🗺️
            </div>

            <p className="text-slate-400">
              Live map will be integrated here
            </p>

            <p className="text-xs text-slate-600 mt-2">
              Incident and unit locations
            </p>

          </div>

        </div>

      </div>

    </AppShell>
  )
}
/* =========================
   Routes
========================= */

export default function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

    </Routes>
  )
}
