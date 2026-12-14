import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const menu = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/items', label: 'Items (Form)', icon: '📝' },
  { to: '/profile', label: 'Profile', icon: '👤' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <div className="layout">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">MyApp</div>
        <nav>
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to} end onClick={() => setOpen(false)}>
              <span>{m.icon}</span> {m.label}
            </NavLink>
          ))}
        </nav>
        <button className="btn btn-outline logout" onClick={logout}>
          Logout
        </button>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            ☰
          </button>
          <span>Hi, {user?.name}</span>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
      {open && <div className="backdrop" onClick={() => setOpen(false)} />}
    </div>
  )
}
