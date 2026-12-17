// Temporary homepage slides.
// Later, this service will retrieve slides from Firebase Firestore.

export async function getHomepageSlides() {
  return [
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
  ]
}

// Temporary welcome section content.
// Later, this will be retrieved from Firebase Firestore.

export async function getHomepageWelcome() {
  return {
    heading: 'Welcome to Divine Harvesters Christian Ministries',
    description:
      'A place to worship, grow in faith, build fellowship and serve our community.',
    buttonText: 'Learn More About Us',
    buttonLink: '/about',
  }
}

// Temporary homepage About section content.
// Later, this will be retrieved from Firebase Firestore.

export async function getHomepageAbout() {
  return {
    image: '/images/hero-congregation.jpg',
    heading: 'About Divine Harvesters Christian Ministries',
    description:
      'Divine Harvesters Christian Ministries is a place where people come together to worship God, grow in faith, build meaningful relationships and serve their communities.',
    buttonText: 'Discover Our Church',
    buttonLink: '/about',
  }
}

// Temporary homepage branch data.
// Later, this will be retrieved from Firebase Firestore.

export async function getHomepageBranches() {
  return [
    {
      id: 'branch-1',
      slug: 'buhweju',
      name: 'Divine Harvesters Christian Ministries - Buhweju',
      location: 'Buhweju, Uganda',
      description:
        'A place to worship, grow in faith and serve the community.',
      image: '/images/hero-congregation.jpg',
    },
    {
      id: 'branch-2',
      slug: 'kikoni',
      name: 'Divine Harvesters Christian Ministries - Kikoni',
      location: 'Kikoni, Uganda',
      description:
        'Growing together in Christ through worship and fellowship.',
      image: '/images/hero-worship.jpg',
    },
    {
      id: 'branch-3',
      slug: 'mbarara',
      name: 'Divine Harvesters Christian Ministries - Mbarara',
      location: 'Mbarara, Uganda',
      description:
        'Sharing the Word of God and building a community of faith.',
      image: '/images/hero-preaching.jpg',
    },
  ]
}
