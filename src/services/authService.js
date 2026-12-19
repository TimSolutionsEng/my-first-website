
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getIdTokenResult,
} from 'firebase/auth'

import { auth } from './firebaseServices'

// Sign in an administrator.
export function loginAdmin(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

// Sign out the current administrator.
export function logoutAdmin() {
  return signOut(auth)
}

// Monitor authentication status.
export function monitorAuth(callback) {
  return onAuthStateChanged(auth, callback)
}

// Retrieve the trusted administrator role.
export async function getAdminRole(user) {
  if (!user) return null

  const tokenResult = await getIdTokenResult(user, true)

  const role = tokenResult.claims.role

  if (role === 'super_admin' || role === 'content_admin') {
    return role
  }

  return null
}

// Check whether the user has an administrator role.
export async function checkAdminRole(user) {
  const role = await getAdminRole(user)

  return role !== null
}
