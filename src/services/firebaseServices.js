
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import app from '../config/firebase'

// Firebase Authentication
export const auth = getAuth(app)

// Cloud Firestore Database
export const db = getFirestore(app)
