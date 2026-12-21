
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from './firebaseServices'

const leadershipCollection = collection(db, 'leadership')

// Convert Firestore documents into ordinary JavaScript objects.
function formatLeaders(snapshot) {
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Get all leaders for the admin page, including drafts.
export async function getLeadership() {
  const snapshot = await getDocs(leadershipCollection)
  return formatLeaders(snapshot)
}

// Get only published leaders for the public website.
export async function getPublishedLeadership() {
  const publishedQuery = query(
    leadershipCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)
  return formatLeaders(snapshot)
}

// Add a new leader.
export async function createLeader(leaderData) {
  const newLeader = {
    name: leaderData.name,
    role: leaderData.role,
    bio: leaderData.bio,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(leadershipCollection, newLeader)
}

// Update an existing leader.
export async function updateLeader(leaderId, leaderData) {
  const leaderReference = doc(db, 'leadership', leaderId)

  await updateDoc(leaderReference, {
    name: leaderData.name,
    role: leaderData.role,
    bio: leaderData.bio,
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish a leader.
export async function setLeaderPublished(leaderId, published) {
  const leaderReference = doc(db, 'leadership', leaderId)

  await updateDoc(leaderReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete a leader.
export async function deleteLeader(leaderId) {
  const leaderReference = doc(db, 'leadership', leaderId)
  await deleteDoc(leaderReference)
}
