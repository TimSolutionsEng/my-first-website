
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedMinistries } from '../services/ministries'
import './Ministries.css'

function Ministries() {
  const [ministries, setMinistries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let isMounted = true

    getPublishedMinistries()
      .then((data) => {
        if (isMounted) {
          setMinistries(data)
        }
      })
      .catch((err) => {
        console.error('Unable to load ministries:', err)

        if (isMounted) {
          setError(true)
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

        {loading ? (
          <p className="ministries-status">
            Loading our ministries...
          </p>
        ) : error ? (
          <p className="ministries-status">
            We could not load our ministries. Please try again later.
          </p>
        ) : ministries.length === 0 ? (
          <div className="ministries-placeholder">
            <div className="ministries-placeholder-icon">✦</div>

            <h3>Our Ministry Teams</h3>

            <p>
              Our ministry information will be published here soon.
            </p>
          </div>
        ) : (
          <div className="ministries-grid">
            {ministries.map((ministry) => (
              <article
                className="ministry-card"
                key={ministry.id}
              >
                <div className="ministry-card-icon">✦</div>

                <div className="ministry-card-content">
                  <h3>{ministry.name}</h3>

                  <p>{ministry.description}</p>

                  {ministry.leader && (
                    <div className="ministry-card-detail">
                      <strong>Ministry Leader:</strong>
                      <span>{ministry.leader}</span>
                    </div>
                  )}

                  {ministry.meetingDays && (
                    <div className="ministry-card-detail">
                      <strong>Meeting Days:</strong>
                      <span>{ministry.meetingDays}</span>
                    </div>
                  )}

                  {ministry.meetingTime && (
                    <div className="ministry-card-detail">
                      <strong>Meeting Time:</strong>
                      <span>{ministry.meetingTime}</span>
                    </div>
                  )}

                  {ministry.phone && (
                    <div className="ministry-card-detail">
                      <strong>Contact:</strong>
                      <span>{ministry.phone}</span>
                    </div>
                  )}

                  {ministry.email && (
                    <div className="ministry-card-detail">
                      <strong>Email:</strong>
                      <span>{ministry.email}</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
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
