
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedAnnouncements } from '../services/announcements'
import './Announcements.css'

// Format Firestore announcement dates for display.
function formatAnnouncementDate(timestamp) {
  if (!timestamp) return ''

  const date = typeof timestamp.toDate === 'function'
    ? timestamp.toDate()
    : new Date(timestamp)

  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleDateString('en-UG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function Announcements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Retrieve published announcements from Firestore.
  useEffect(() => {
    let isMounted = true

    getPublishedAnnouncements()
      .then((publishedAnnouncements) => {
        if (isMounted) {
          setAnnouncements(publishedAnnouncements)
        }
      })
      .catch((error) => {
        console.error('Unable to load published announcements:', error)

        if (isMounted) {
          setError(
            'We are unable to load announcements at the moment. Please try again later.'
          )
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="announcements-page">
      <section className="announcements-hero">
        <span className="announcements-eyebrow">
          STAY CONNECTED
        </span>
        <h1>Church Announcements</h1>
        <p>
          Stay informed about what's happening in our church family,
          from important updates to opportunities to worship, serve
          and grow together.
        </p>
      </section>

      <section className="announcements-intro">
        <span className="announcements-label">
          THE LATEST FROM OUR CHURCH
        </span>
        <h2>News, Updates and Important Information</h2>
        <p>
          This is where we share important messages and updates
          to help keep our church community informed and connected.
        </p>
      </section>

      <section className="announcements-list-section">
        <div className="announcements-heading">
          <div>
            <span className="announcements-label">
              KEEP UP TO DATE
            </span>
            <h2>Latest Announcements</h2>
          </div>
          <span className="announcements-heading-mark">✦</span>
        </div>

        {loading ? (
          <div className="announcements-empty">
            <p>Loading announcements...</p>
          </div>
        ) : error ? (
          <div className="announcements-empty">
            <h3>Announcements Temporarily Unavailable</h3>
            <p>{error}</p>
          </div>
        ) : announcements.length === 0 ? (
          <div className="announcements-empty">
            <span className="announcements-empty-icon">✧</span>
            <h3>No New Announcements</h3>
            <p>
              There are no announcements to share right now.
              Please check back soon for updates from our church.
            </p>
          </div>
        ) : (
          <div className="announcements-grid">
            {announcements.map((announcement) => (
              <article
                className="announcement-card"
                key={announcement.id}
              >
                <div className="announcement-card-content">
                  {announcement.category && (
                    <span className="announcement-category">
                      {announcement.category}
                    </span>
                  )}

                  <h3>{announcement.title}</h3>

                  <p className="announcement-message">
                    {announcement.message}
                  </p>

                  {announcement.createdAt && (
                    <span className="announcement-date">
                      Published {formatAnnouncementDate(announcement.createdAt)}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="announcements-closing">
        <span>GROWING TOGETHER AS ONE CHURCH FAMILY</span>
        <h2>Stay Connected. Stay Involved.</h2>
        <p>
          If you have questions about any of our announcements,
          we would be glad to hear from you.
        </p>
        <Link to="/contact" className="announcements-button">
          Get in Touch
        </Link>
      </section>
    </div>
  )
}

export default Announcements
