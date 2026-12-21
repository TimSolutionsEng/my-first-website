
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

const ministriesCollection = collection(db, 'ministries')

function formatMinistries(snapshot) {
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Retrieve all ministries for administrators.
export async function getMinistries() {
  const snapshot = await getDocs(ministriesCollection)
  return formatMinistries(snapshot)
}

// Retrieve published ministries for the public website.
export async function getPublishedMinistries() {
  const publishedQuery = query(
    ministriesCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)
  return formatMinistries(snapshot)
}

// Retrieve one published ministry using its URL slug.
export async function getMinistryBySlug(slug) {
  const ministryQuery = query(
    ministriesCollection,
    where('slug', '==', slug),
    where('published', '==', true)
  )

  const snapshot = await getDocs(ministryQuery)

  if (snapshot.empty) return null

  const document = snapshot.docs[0]

  return {
    id: document.id,
    ...document.data(),
  }
}

// Create a new ministry.
export async function createMinistry(ministryData) {
  const newMinistry = {
    name: ministryData.name,
    slug: ministryData.slug,
    description: ministryData.description,
    leader: ministryData.leader || '',
    meetingDays: ministryData.meetingDays || '',
    meetingTime: ministryData.meetingTime || '',
    phone: ministryData.phone || '',
    email: ministryData.email || '',
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(ministriesCollection, newMinistry)
}

// Update an existing ministry.
export async function updateMinistry(ministryId, ministryData) {
  const ministryReference = doc(db, 'ministries', ministryId)

  await updateDoc(ministryReference, {
    name: ministryData.name,
    slug: ministryData.slug,
    description: ministryData.description,
    leader: ministryData.leader || '',
    meetingDays: ministryData.meetingDays || '',
    meetingTime: ministryData.meetingTime || '',
    phone: ministryData.phone || '',
    email: ministryData.email || '',
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish a ministry.
export async function setMinistryPublished(ministryId, published) {
  const ministryReference = doc(db, 'ministries', ministryId)

  await updateDoc(ministryReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete a ministry.
export async function deleteMinistry(ministryId) {
  const ministryReference = doc(db, 'ministries', ministryId)
  await deleteDoc(ministryReference)
}
