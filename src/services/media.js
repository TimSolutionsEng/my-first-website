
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

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage'

import { db } from './firebaseServices'
import app from '../config/firebase'

const mediaCollection = collection(db, 'media')
const storage = getStorage(app)

function formatMedia(snapshot) {
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

export async function getAllMedia() {
  const snapshot = await getDocs(mediaCollection)
  return formatMedia(snapshot)
}

export async function getPublishedMedia() {
  const publishedQuery = query(
    mediaCollection,
    where('published', '==', true)
  )

  const snapshot = await getDocs(publishedQuery)
  return formatMedia(snapshot)
}

export async function uploadMediaImage(file) {
  if (!file) {
    throw new Error('Please select an image.')
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ]

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Only JPG, PNG and WebP images are supported.')
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must not exceed 5 MB.')
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
  const storagePath = `media/${Date.now()}-${safeName}`
  const imageReference = ref(storage, storagePath)

  await uploadBytes(imageReference, file, {
    contentType: file.type,
  })

  const imageUrl = await getDownloadURL(imageReference)

  return {
    imageUrl,
    storagePath,
  }
}

export async function createMediaItem(mediaData, imageFile) {
  const uploadedImage = await uploadMediaImage(imageFile)

  const newItem = {
    title: mediaData.title,
    description: mediaData.description,
    category: mediaData.category,
    image: uploadedImage.imageUrl,
    storagePath: uploadedImage.storagePath,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  return await addDoc(mediaCollection, newItem)
}

export async function updateMediaItem(mediaId, mediaData, imageFile) {
  const mediaReference = doc(db, 'media', mediaId)

  const changes = {
    title: mediaData.title,
    description: mediaData.description,
    category: mediaData.category,
    updatedAt: serverTimestamp(),
  }

  if (imageFile) {
    const uploadedImage = await uploadMediaImage(imageFile)

    changes.image = uploadedImage.imageUrl
    changes.storagePath = uploadedImage.storagePath
  }

  await updateDoc(mediaReference, changes)

  if (imageFile && mediaData.oldStoragePath) {
    try {
      await deleteObject(ref(storage, mediaData.oldStoragePath))
    } catch (error) {
      console.warn('Old image could not be removed:', error)
    }
  }
}

export async function setMediaPublished(mediaId, published) {
  const mediaReference = doc(db, 'media', mediaId)

  await updateDoc(mediaReference, {
    published,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteMediaItem(mediaId, storagePath) {
  const mediaReference = doc(db, 'media', mediaId)

  await deleteDoc(mediaReference)

  if (storagePath) {
    try {
      await deleteObject(ref(storage, storagePath))
    } catch (error) {
      console.warn('Image file could not be removed:', error)
    }
  }
}
