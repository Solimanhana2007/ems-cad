import { useNavigate } from 'react-router-dom'

export default function AppShell({ children }) {
  const navigate = useNavigate()

  const role = localStorage.getItem('ems_role')

  const handleLogout = () => {
    localStorage.removeItem('ems_role')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">

        {/* Logo */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center">
              <span className="text-sm font-bold">
                EMS
              </span>
            </div>

            <div>
              <h1 className="font-bold">
                EMS CAD
              </h1>

              <p className="text-xs text-slate-400">
                Emergency Services
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full text-left px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
          >
            Dashboard
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Incidents
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Dispatch
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Units
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Map
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Hospitals
          </button>

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Reports
          </button>

        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-slate-800">

          <button
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition mb-2"
          >
            Settings
          </button>

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded-lg text-red-400 hover:bg-red-950/30 transition"
          >
            Logout
          </button>

        </div>

      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

          <div>
            <h2 className="font-semibold">
              EMS Operations
            </h2>
          </div>

          <div className="flex items-center gap-5">

            {/* Notifications */}
            <button className="relative text-slate-300 hover:text-white">
              🔔

              <span className="absolute -top-1 -right-2 w-4 h-4 bg-red-600 text-[10px] rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* User */}
            <div className="text-right">
              <p className="text-sm font-medium">
                Demo User
              </p>

              <p className="text-xs text-slate-400">
                {role}
              </p>
            </div>

            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
              👤
            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>

      </div>

    </div>
  )
}