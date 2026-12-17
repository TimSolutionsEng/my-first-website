
import { Link } from 'react-router-dom'
import './Leadership.css'

function Leadership() {
  return (
    <div className="leadership-page">

      {/* Page introduction */}
      <section className="leadership-hero">
        <div className="leadership-hero-content">
          <span className="leadership-label">SERVING WITH PURPOSE</span>

          <h1>Our Leadership</h1>

          <p>
            Meet the people entrusted with guiding,
            teaching and serving the Divine Harvesters
            Christian Ministries family.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="leadership-intro">
        <span className="leadership-label">LEADERSHIP AND SERVICE</span>

        <h2>Leading Through Faith and Service</h2>

        <p>
          We believe spiritual leadership is a calling to serve,
          encourage and equip others in their walk with Christ.
          Our leaders are committed to teaching God's Word,
          nurturing believers and strengthening our church family.
        </p>
      </section>

      {/* Leadership profiles */}
      <section className="leadership-team">
        <div className="leadership-team-heading">
          <span className="leadership-label">MEET OUR TEAM</span>

          <h2>Our Pastors and Leaders</h2>

          <p>
            Get to know the people serving across our church
            and its different ministries.
          </p>
        </div>

        <div className="leadership-empty">
          <div className="leadership-empty-icon">✦</div>

          <h3>Our Leadership Profiles</h3>

          <p>
            Leadership profiles, photographs and biographies
            will be published here.
          </p>
        </div>
      </section>

      {/* Scripture section */}
      <section className="leadership-scripture">
        <span className="leadership-label">OUR FOUNDATION</span>

        <blockquote>
          "Shepherd the flock of God which is among you,
          serving as overseers, not by compulsion but willingly."
        </blockquote>

        <p>1 Peter 5:2 (NKJV)</p>
      </section>

      {/* Closing invitation */}
      <section className="leadership-invitation">
        <span className="leadership-label">GROW WITH US</span>

        <h2>Be Part of Our Church Family</h2>

        <p>
          Discover opportunities to worship, connect
          and serve alongside our church community.
        </p>

        <Link to="/ministries" className="leadership-button">
          Explore Our Ministries
        </Link>
      </section>

    </div>
  )
}

export default Leadership
