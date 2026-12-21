
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedEvents } from '../services/events'
import './Events.css'

// Format event dates for display.
function formatEventDate(date) {
  if (!date) return ''

  const [year, month, day] = date.split('-')
  const eventDate = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  )

  return eventDate.toLocaleDateString('en-UG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Retrieve published events from Firestore.
  useEffect(() => {
    async function loadEvents() {
      try {
        const publishedEvents = await getPublishedEvents()
        setEvents(publishedEvents)
      } catch (error) {
        console.error('Unable to load published events:', error)
        setError('We are unable to load events at the moment. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadEvents()
  }, [])

  return (
    <div className="events-page">
      <section className="events-hero">
        <span className="events-eyebrow">LIFE IN OUR CHURCH</span>
        <h1>Church Events</h1>
        <p>
          Gather with us for worship, fellowship, learning and moments
          that strengthen our walk with Christ.
        </p>
      </section>

      <section className="events-intro">
        <span className="events-label">BE PART OF SOMETHING MEANINGFUL</span>
        <h2>Growing Together in Faith</h2>
        <p>
          Our church events create opportunities for believers to connect,
          serve, learn and celebrate God's goodness together.
        </p>
      </section>

      <section className="events-list-section">
        <div className="events-heading">
          <div>
            <span className="events-label">WHAT'S HAPPENING</span>
            <h2>Upcoming Events</h2>
          </div>
          <span className="events-heading-mark">✦</span>
        </div>

        {loading ? (
          <div className="events-empty">
            <p>Loading upcoming events...</p>
          </div>
        ) : error ? (
          <div className="events-empty">
            <h3>Events Temporarily Unavailable</h3>
            <p>{error}</p>
          </div>
        ) : events.length === 0 ? (
          <div className="events-empty">
            <span className="events-empty-icon">✧</span>
            <h3>New Gatherings Coming Soon</h3>
            <p>
              Details of upcoming services, conferences, fellowships and
              special church gatherings will appear here.
            </p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <article className="event-card" key={event.id}>
                {event.image && (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="event-card-image"
                  />
                )}

                <div className="event-card-content">
                  <span className="event-card-date">
                    {formatEventDate(event.date)}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>

                  <div className="event-card-details">
                    <span>
                      <strong>Time:</strong> {event.time}
                    </span>

                    <span>
                      <strong>Location:</strong> {event.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="events-closing">
        <span>COME AND BE PART OF OUR STORY</span>
        <h2>There Is a Place for You Here.</h2>
        <p>
          We look forward to sharing meaningful moments of faith and
          fellowship with you.
        </p>
        <Link to="/contact" className="events-button">
          Get in Touch
        </Link>
      </section>
    </div>
  )
}

export default Events
