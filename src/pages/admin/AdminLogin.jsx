
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  loginAdmin,
  logoutAdmin,
  checkAdminRole,
} from '../../services/authService'
import './AdminLogin.css'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      const credential = await loginAdmin(email, password)
      const isAdmin = await checkAdminRole(credential.user)

      if (!isAdmin) {
        await logoutAdmin()
        setError('You are not authorised to access the administrator area.')
        return
      }

      navigate('/admin/dashboard')
    } catch {
      setError('Login failed. Please check your credentials and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <img
            src="/images/church-logo.png"
            alt="Divine Harvesters Christian Ministries"
          />
        </div>

        <span className="admin-login-label">ADMINISTRATION PORTAL</span>

        <h1>Welcome Back</h1>

        <p className="admin-login-description">
          Sign in to manage Divine Harvesters Christian Ministries.
        </p>

        {error && (
          <div className="admin-login-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email Address</label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="admin-login-footer">
          Divine Harvesters Christian Ministries
        </p>
      </div>
    </div>
  )
}

export default AdminLogin
