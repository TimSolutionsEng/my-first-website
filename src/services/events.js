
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

// Reference to the events collection in Firestore.
const eventsCollection = collection(db, 'events')

// Retrieve all events for administrators.
export async function getEvents() {
  const snapshot = await getDocs(eventsCollection)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Retrieve published events for public website visitors.
export async function getPublishedEvents() {
  const publishedEventsQuery = query(
    eventsCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedEventsQuery)

  const events = snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))

  // Sort events by date, starting with the earliest.
  return events.sort((a, b) => a.date.localeCompare(b.date))
}

// Create a new church event.
export async function createEvent(eventData) {
  const newEvent = {
    ...eventData,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(eventsCollection, newEvent)
}

// Update an existing church event.
export async function updateEvent(eventId, eventData) {
  const eventReference = doc(db, 'events', eventId)

  await updateDoc(eventReference, {
    ...eventData,
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish an event.
export async function setEventPublished(eventId, published) {
  const eventReference = doc(db, 'events', eventId)

  await updateDoc(eventReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete a church event.
export async function deleteEvent(eventId) {
  const eventReference = doc(db, 'events', eventId)

  await deleteDoc(eventReference)
}
