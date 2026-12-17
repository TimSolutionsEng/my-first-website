
import { Link } from 'react-router-dom'
import './Ministries.css'

function Ministries() {
  return (
    <div className="ministries-page">

      {/* Page introduction */}
      <section className="ministries-hero">
        <div className="ministries-hero-content">
          <span className="ministry-label">SERVING GOD TOGETHER</span>

          <h1>Our Ministries</h1>

          <p>
            Discover opportunities to grow in faith,
            develop your gifts and serve God alongside
            the Divine Harvesters church family.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="ministries-intro">
        <span className="ministry-label">GROW. SERVE. CONNECT.</span>

        <h2>There Is a Place for Everyone</h2>

        <p>
          Every believer has gifts and abilities that can
          be used to serve God and strengthen the church.
          Our ministries provide opportunities to connect,
          grow spiritually and make a difference.
        </p>
      </section>

      {/* Ministry listings */}
      <section className="ministries-list">
        <div className="ministries-list-heading">
          <span className="ministry-label">GET INVOLVED</span>

          <h2>Discover Our Ministries</h2>

          <p>
            Explore the different areas of service
            within our church family.
          </p>
        </div>

        <div className="ministries-placeholder">
          <div className="ministries-placeholder-icon">✦</div>

          <h3>Our Ministry Teams</h3>

          <p>
            Ministry names, descriptions, photographs
            and leaders will be published here.
          </p>
        </div>
      </section>

      {/* Scripture */}
      <section className="ministries-scripture">
        <span className="ministry-label">SERVING WITH PURPOSE</span>

        <blockquote>
          "As each one has received a gift, minister it
          to one another, as good stewards of the
          manifold grace of God."
        </blockquote>

        <p>1 Peter 4:10 (NKJV)</p>
      </section>

      {/* Closing invitation */}
      <section className="ministries-invitation">
        <span className="ministry-label">YOUR GIFTS MATTER</span>

        <h2>Find Your Place to Serve</h2>

        <p>
          Take the next step and discover how you can
          become part of what God is doing in our church.
        </p>

        <Link to="/contact" className="ministries-button">
          Get Involved
        </Link>
      </section>

    </div>
  )
}

export default Ministries
