
import { Link } from 'react-router-dom'
import './Events.css'

function Events() {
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

        <div className="events-empty">
          <span className="events-empty-icon">✧</span>
          <h3>New Gatherings Coming Soon</h3>
          <p>
            Details of upcoming services, conferences, fellowships and
            special church gatherings will appear here.
          </p>
        </div>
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
