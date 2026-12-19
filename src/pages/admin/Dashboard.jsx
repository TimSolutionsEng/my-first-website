
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../../services/firebaseServices'
import {
  getAdminRole,
  logoutAdmin,
} from '../../services/authService'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [role, setRole] = useState(null)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAdminDetails() {
      try {
        const user = auth.currentUser

        if (!user) {
          navigate('/admin/login', { replace: true })
          return
        }

        const adminRole = await getAdminRole(user)

        if (!adminRole) {
          navigate('/admin/login', { replace: true })
          return
        }

        setRole(adminRole)
        setEmail(user.email || '')
      } catch {
        navigate('/admin/login', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    loadAdminDetails()
  }, [navigate])

  async function handleLogout() {
    try {
      await logoutAdmin()
      navigate('/admin/login', { replace: true })
    } catch {
      alert('Unable to sign out. Please try again.')
    }
  }

  const sections = [
    {
      title: 'Homepage',
      description: 'Manage homepage slides and welcome messages.',
      path: '/admin/homepage',
    },
    {
      title: 'Branches',
      description: 'Add, edit and manage church branches.',
      path: '/admin/branches',
    },
    {
      title: 'Leadership',
      description: 'Manage pastors and leadership profiles.',
      path: '/admin/pastors',
    },
    {
      title: 'Ministries',
      description: 'Manage church ministries.',
      path: '/admin/ministries',
    },
    {
      title: 'Sermons',
      description: 'Manage sermon titles, speakers and recordings.',
      path: '/admin/sermons',
    },
    {
      title: 'Media',
      description: 'Manage church photographs and media.',
      path: '/admin/media',
    },
    {
      title: 'Events',
      description: 'Manage upcoming church events.',
      path: '/admin/events',
    },
    {
      title: 'Announcements',
      description: 'Publish church announcements.',
      path: '/admin/announcements',
    },
    {
      title: 'Church Settings',
      description: 'Update contact information and church details.',
      path: '/admin/settings',
    },
  ]

  if (loading || !role) {
    return <p>Loading administrator dashboard...</p>
  }

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <div>
            <p>DIVINE HARVESTERS CHRISTIAN MINISTRIES</p>
            <h1>Administrator Dashboard</h1>
            <span>Manage your church website from one place.</span>
          </div>

          <div className="dashboard-account">
            <span>{email}</span>
            <strong>
              {role === 'super_admin' ? 'Super Admin' : 'Content Admin'}
            </strong>
            <button onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>Welcome to your workspace</h2>
        <p>Select a section to manage your church website.</p>

        <div className="dashboard-grid">
          {sections.map((section) => (
            <Link
              to={section.path}
              className="dashboard-card"
              key={section.title}
            >
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <span>Manage section →</span>
            </Link>
          ))}

          {role === 'super_admin' && (
            <Link
              to="/admin/administrators"
              className="dashboard-card"
            >
              <h3>Administrator Accounts</h3>
              <p>Add, manage and remove trusted website administrators.</p>
              <span>Manage administrators →</span>
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
