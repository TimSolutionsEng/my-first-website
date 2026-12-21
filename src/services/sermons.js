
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

// Reference to the sermons collection.
const sermonsCollection = collection(db, 'sermons')

// Retrieve all sermons for administrators.
export async function getSermons() {
  const snapshot = await getDocs(sermonsCollection)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Retrieve published sermons for public visitors.
export async function getPublishedSermons() {
  const publishedQuery = query(
    sermonsCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Create a new text-based sermon.
export async function createSermon(sermonData) {
  const newSermon = {
    title: sermonData.title,
    preacher: sermonData.preacher,
    date: sermonData.date,
    verses: sermonData.verses || [],
    keyPoints: sermonData.keyPoints || [],
    summary: sermonData.summary,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(sermonsCollection, newSermon)
}

// Update an existing sermon.
export async function updateSermon(sermonId, sermonData) {
  const sermonReference = doc(db, 'sermons', sermonId)

  await updateDoc(sermonReference, {
    title: sermonData.title,
    preacher: sermonData.preacher,
    date: sermonData.date,
    verses: sermonData.verses || [],
    keyPoints: sermonData.keyPoints || [],
    summary: sermonData.summary,
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish a sermon.
export async function setSermonPublished(sermonId, published) {
  const sermonReference = doc(db, 'sermons', sermonId)

  await updateDoc(sermonReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete a sermon.
export async function deleteSermon(sermonId) {
  const sermonReference = doc(db, 'sermons', sermonId)

  await deleteDoc(sermonReference)
}
