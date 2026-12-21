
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

// Reference to the announcements collection.
const announcementsCollection = collection(db, 'announcements')

// Retrieve all announcements for administrators.
export async function getAnnouncements() {
  const snapshot = await getDocs(announcementsCollection)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Retrieve published announcements for public visitors.
export async function getPublishedAnnouncements() {
  const publishedQuery = query(
    announcementsCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Create a new announcement.
export async function createAnnouncement(announcementData) {
  const newAnnouncement = {
    ...announcementData,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(announcementsCollection, newAnnouncement)
}

// Update an existing announcement.
export async function updateAnnouncement(announcementId, announcementData) {
  const announcementReference = doc(
    db,
    'announcements',
    announcementId
  )

  await updateDoc(announcementReference, {
    ...announcementData,
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish an announcement.
export async function setAnnouncementPublished(
  announcementId,
  published
) {
  const announcementReference = doc(
    db,
    'announcements',
    announcementId
  )

  await updateDoc(announcementReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete an announcement.
export async function deleteAnnouncement(announcementId) {
  const announcementReference = doc(
    db,
    'announcements',
    announcementId
  )

  await deleteDoc(announcementReference)
}
