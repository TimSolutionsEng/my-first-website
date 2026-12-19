import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logoutAdmin } from '../services/authService'
import './AdminLayout.css'

function AdminLayout() {
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logoutAdmin()
      navigate('/admin/login', { replace: true })
    } catch {
      alert('Unable to sign out. Please try again.')
    }
  }

  const navigation = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Homepage', path: '/admin/homepage' },
    { name: 'Branches', path: '/admin/branches' },
    { name: 'Leadership', path: '/admin/pastors' },
    { name: 'Ministries', path: '/admin/ministries' },
    { name: 'Sermons', path: '/admin/sermons' },
    { name: 'Media', path: '/admin/media' },
    { name: 'Events', path: '/admin/events' },
    { name: 'Announcements', path: '/admin/announcements' },
    { name: 'Church Settings', path: '/admin/settings' },
  ]

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <img src="/images/church-logo.png" alt="Church logo" />
          <h2>Church Admin</h2>
        </div>

        <nav className="admin-navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'admin-nav-link active' : 'admin-nav-link'
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <button
          className="admin-sidebar-logout"
          onClick={handleLogout}
        >
          Sign Out
        </button>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout