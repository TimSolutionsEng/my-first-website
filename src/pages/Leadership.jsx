
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedLeadership } from '../services/leadership'
import './Leadership.css'

function Leadership() {
  const [leaders, setLeaders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let isMounted = true

    getPublishedLeadership()
      .then((data) => {
        if (isMounted) {
          setLeaders(data)
        }
      })
      .catch((loadError) => {
        console.error('Error loading leadership profiles:', loadError)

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
    <div className="leadership-page">

      {/* Page introduction */}
      <section className="leadership-hero">
        <div className="leadership-hero-content">
          <span className="leadership-label">
            SERVING WITH PURPOSE
          </span>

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
        <span className="leadership-label">
          LEADERSHIP AND SERVICE
        </span>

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
          <span className="leadership-label">
            MEET OUR TEAM
          </span>

          <h2>Our Pastors and Leaders</h2>

          <p>
            Get to know the people serving across our church
            and its different ministries.
          </p>
        </div>

        {loading ? (
          <div className="leadership-status">
            Loading our leadership team...
          </div>
        ) : error ? (
          <div className="leadership-status">
            We could not load the leadership profiles.
            Please try again later.
          </div>
        ) : leaders.length === 0 ? (
          <div className="leadership-empty">
            <div className="leadership-empty-icon">✦</div>

            <h3>Our Leadership Profiles</h3>

            <p>
              Leadership profiles, photographs and biographies
              will be published here.
            </p>
          </div>
        ) : (
          <div className="leadership-grid">
            {leaders.map((leader) => (
              <article className="leadership-card" key={leader.id}>

                <div className="leadership-card-icon">
                  ✦
                </div>

                <div className="leadership-card-content">
                  <h3>{leader.name}</h3>

                  <span className="leadership-card-role">
                    {leader.role}
                  </span>

                  <p>{leader.bio}</p>
                </div>

              </article>
            ))}
          </div>
        )}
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
