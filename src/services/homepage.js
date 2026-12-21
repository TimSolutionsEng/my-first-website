
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebaseServices'

const homepageRef = doc(db, 'siteContent', 'homepage')

// Default homepage content used when Firestore has no homepage document yet.
const defaultHomepage = {
  published: true,

  slides: [
    {
      id: 'slide-1',
      image: '/images/hero-worship.jpg',
      heading: 'A Place to Grow in Faith',
      description:
        'Join us as we worship, grow together and serve our community.',
      buttonText: 'Plan Your Visit',
      buttonLink: '/branches',
    },
    {
      id: 'slide-2',
      image: '/images/hero-preaching.jpg',
      heading: 'Growing Through the Word',
      description:
        'Discover the Word of God and strengthen your walk of faith.',
      buttonText: 'Explore Sermons',
      buttonLink: '/sermons',
    },
    {
      id: 'slide-3',
      image: '/images/hero-congregation.jpg',
      heading: 'A Family United in Christ',
      description:
        'Experience fellowship, worship and a welcoming church community.',
      buttonText: 'About Our Church',
      buttonLink: '/about',
    },
  ],

  welcome: {
    heading: 'Welcome to Divine Harvesters Christian Ministries',
    description:
      'A place to worship, grow in faith, build fellowship and serve our community.',
    buttonText: 'Learn More About Us',
    buttonLink: '/about',
  },

  about: {
    image: '/images/hero-congregation.jpg',
    heading: 'About Divine Harvesters Christian Ministries',
    description:
      'Divine Harvesters Christian Ministries is a place where people come together to worship God, grow in faith, build meaningful relationships and serve their communities.',
    buttonText: 'Discover Our Church',
    buttonLink: '/about',
  },
}

// Retrieve homepage content.
export async function getHomepageContent() {
  const snapshot = await getDoc(homepageRef)

  if (!snapshot.exists()) {
    return defaultHomepage
  }

  return {
    ...defaultHomepage,
    ...snapshot.data(),
  }
}

// Save homepage content.
export async function saveHomepageContent(content) {
  await setDoc(
    homepageRef,
    {
      ...content,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

// Existing functions used by the public homepage.
export async function getHomepageSlides() {
  const content = await getHomepageContent()
  return content.slides
}

export async function getHomepageWelcome() {
  const content = await getHomepageContent()
  return content.welcome
}

export async function getHomepageAbout() {
  const content = await getHomepageContent()
  return content.about
}
