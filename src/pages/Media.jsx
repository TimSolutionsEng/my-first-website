
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedMedia } from '../services/media'
import './Media.css'

const fallbackImages = [
  {
    id: 'fallback-worship',
    image: '/images/hero-worship.jpg',
    title: 'Moments in His Presence',
    category: 'Worship',
    description: 'Church worship gathering',
  },
  {
    id: 'fallback-fellowship',
    image: '/images/hero-congregation.jpg',
    title: 'Growing Together',
    category: 'Fellowship',
    description: 'Church congregation gathered together',
  },
  {
    id: 'fallback-word',
    image: '/images/hero-preaching.jpg',
    title: 'Learning and Growing',
    category: 'The Word',
    description: 'Church preaching and teaching',
  },
]

function Media() {
  const [media, setMedia] = useState(fallbackImages)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadMedia() {
      try {
        const items = await getPublishedMedia()

        if (isMounted && items.length > 0) {
          setMedia(items)
        }
      } catch (error) {
        console.error('Unable to load gallery:', error)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadMedia()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="media-page">
      <section className="media-hero">
        <div className="media-hero-content">
          <span className="media-label">MOMENTS OF FAITH AND FELLOWSHIP</span>
          <h1>Our Media Gallery</h1>
          <p>
            Experience the moments, celebrations and
            memories that make up life at Divine Harvesters
            Christian Ministries.
          </p>
        </div>
      </section>

      <section className="media-intro">
        <span className="media-label">OUR CHURCH LIFE</span>
        <h2>Capturing Moments That Matter</h2>
        <p>
          From worship gatherings and conferences to
          community outreach and fellowship, every moment
          tells a story of faith, love and togetherness.
        </p>
      </section>

      <section className="media-gallery-section">
        <div className="media-gallery-heading">
          <span className="media-label">EXPLORE OUR MEMORIES</span>
          <h2>Life Within Our Church</h2>
          <p>
            Browse photographs and videos from our
            church community and activities.
          </p>
        </div>

        {loading ? (
          <p className="media-loading">Loading gallery...</p>
        ) : (
          <div className="media-gallery-grid">
            {media.map((item, index) => (
              <article
                className={
                  index === 0
                    ? 'media-gallery-item media-gallery-large'
                    : 'media-gallery-item'
                }
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.description || item.title}
                />

                <div className="media-gallery-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="media-gallery-note">
          <h3>More Memories Coming Soon</h3>
          <p>
            Our gallery will continue to grow as we share
            more photographs and videos from our church.
          </p>
        </div>
      </section>

      <section className="media-invitation">
        <span className="media-label">BE PART OF THE STORY</span>
        <h2>There Is Always Something Happening</h2>
        <p>
          Join our church family and create meaningful
          memories through worship and fellowship.
        </p>
        <Link to="/events" className="media-button">
          Discover Our Events
        </Link>
      </section>
    </div>
  )
}

export default Media
