
import { Link } from 'react-router-dom'
import './Media.css'

function Media() {
  return (
    <div className="media-page">

      {/* Page introduction */}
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

      {/* Introduction */}
      <section className="media-intro">
        <span className="media-label">OUR CHURCH LIFE</span>

        <h2>Capturing Moments That Matter</h2>

        <p>
          From worship gatherings and conferences to
          community outreach and fellowship, every moment
          tells a story of faith, love and togetherness.
        </p>
      </section>

      {/* Gallery */}
      <section className="media-gallery-section">
        <div className="media-gallery-heading">
          <span className="media-label">EXPLORE OUR MEMORIES</span>

          <h2>Life Within Our Church</h2>

          <p>
            Browse photographs and videos from our
            church community and activities.
          </p>
        </div>

        <div className="media-gallery-grid">

          <article className="media-gallery-item media-gallery-large">
            <img
              src="/images/hero-worship.jpg"
              alt="Church worship gathering"
            />
            <div className="media-gallery-overlay">
              <span>WORSHIP</span>
              <h3>Moments in His Presence</h3>
            </div>
          </article>

          <article className="media-gallery-item">
            <img
              src="/images/hero-congregation.jpg"
              alt="Church congregation gathered together"
            />
            <div className="media-gallery-overlay">
              <span>FELLOWSHIP</span>
              <h3>Growing Together</h3>
            </div>
          </article>

          <article className="media-gallery-item">
            <img
              src="/images/hero-preaching.jpg"
              alt="Church preaching and teaching"
            />
            <div className="media-gallery-overlay">
              <span>THE WORD</span>
              <h3>Learning and Growing</h3>
            </div>
          </article>

        </div>

        <div className="media-gallery-note">
          <h3>More Memories Coming Soon</h3>
          <p>
            Our gallery will continue to grow as we share
            more photographs and videos from our church.
          </p>
        </div>
      </section>

      {/* Closing invitation */}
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
