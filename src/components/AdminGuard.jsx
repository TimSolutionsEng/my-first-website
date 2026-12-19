import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  monitorAuth,
  checkAdminRole,
} from '../services/authService'

function AdminGuard({ children }) {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let active = true

    const unsubscribe = monitorAuth(async (user) => {
      if (!user) {
        if (active) {
          setIsAdmin(false)
          setLoading(false)
        }
        return
      }

      try {
        const authorised = await checkAdminRole(user)

        if (active) {
          setIsAdmin(authorised)
          setLoading(false)
        }
      } catch {
        if (active) {
          setIsAdmin(false)
          setLoading(false)
        }
      }
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  if (loading) {
    return <p>Verifying administrator access...</p>
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default AdminGuard