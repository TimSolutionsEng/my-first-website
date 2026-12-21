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

// Reference to the branches collection.
const branchesCollection = collection(db, 'branches')

// Convert Firestore documents into JavaScript objects.
function formatBranches(snapshot) {
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Retrieve all branches for administrators.
export async function getBranches() {
  const snapshot = await getDocs(branchesCollection)

  return formatBranches(snapshot)
}

// Retrieve only published branches for public visitors.
export async function getPublishedBranches() {
  const publishedQuery = query(
    branchesCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)

  return formatBranches(snapshot)
}

// Retrieve one published branch using its URL slug.
export async function getBranchBySlug(slug) {
  const branchQuery = query(
    branchesCollection,
    where('slug', '==', slug),
    where('published', '==', true)
  )

  const snapshot = await getDocs(branchQuery)

  if (snapshot.empty) {
    return null
  }

  const document = snapshot.docs[0]

  return {
    id: document.id,
    ...document.data(),
  }
}

// Create a new branch.
export async function createBranch(branchData) {
  const newBranch = {
    name: branchData.name,
    slug: branchData.slug,
    location: branchData.location,
    address: branchData.address || '',
    pastor: branchData.pastor || '',
    phone: branchData.phone || '',
    email: branchData.email || '',
    serviceTimes: branchData.serviceTimes || '',
    description: branchData.description,
    image: branchData.image || '',
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(branchesCollection, newBranch)
}

// Update an existing branch.
export async function updateBranch(branchId, branchData) {
  const branchReference = doc(db, 'branches', branchId)

  await updateDoc(branchReference, {
    name: branchData.name,
    slug: branchData.slug,
    location: branchData.location,
    address: branchData.address || '',
    pastor: branchData.pastor || '',
    phone: branchData.phone || '',
    email: branchData.email || '',
    serviceTimes: branchData.serviceTimes || '',
    description: branchData.description,
    image: branchData.image || '',
    updatedAt: serverTimestamp(),
  })
}

// Publish or unpublish a branch.
export async function setBranchPublished(branchId, published) {
  const branchReference = doc(db, 'branches', branchId)

  await updateDoc(branchReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

// Delete a branch.
export async function deleteBranch(branchId) {
  const branchReference = doc(db, 'branches', branchId)

  await deleteDoc(branchReference)
}
