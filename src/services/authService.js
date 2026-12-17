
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

// Check the trusted administrator role.
export async function checkAdminRole(user) {
  if (!user) return false

  const tokenResult = await getIdTokenResult(user, true)

  return tokenResult.claims.admin === true
}
