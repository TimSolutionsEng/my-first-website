
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getHomepageBranches } from '../services/homepage'
import './Branches.css'

function Branches() {
  const [branches, setBranches] = useState([])

  useEffect(() => {
    let isMounted = true

    getHomepageBranches().then((data) => {
      if (isMounted) {
        setBranches(data)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="branches-page">

      {/* Page introduction */}
      <section className="branches-hero">
        <div className="branches-hero-content">
          <span className="branches-label">OUR CHURCH FAMILY</span>

          <h1>Find Your Place of Worship</h1>

          <p>
            Wherever you are, there is a place to worship,
            grow in faith and experience fellowship with us.
          </p>
        </div>
      </section>

      {/* Branch listings */}
      <section className="branches-list-section">
        <div className="branches-list-heading">
          <span className="branches-label">OUR LOCATIONS</span>

          <h2>One Church, Many Communities</h2>

          <p>
            Discover our church locations and find the
            community closest to you.
          </p>
        </div>

        <div className="branches-grid">
          {branches.map((branch) => (
            <article className="branch-card" key={branch.id}>
              <div className="branch-card-image">
                <img src={branch.image} alt={branch.name} />
                <span className="branch-location">
                  {branch.location}
                </span>
              </div>

              <div className="branch-card-content">
                <span className="branch-card-label">
                  DIVINE HARVESTERS CHRISTIAN MINISTRIES
                </span>

                <h3>{branch.name}</h3>

                <p>{branch.description}</p>

                <Link
                  to={`/branches/${branch.slug}`}
                  className="branch-card-button"
                >
                  Explore This Branch →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing invitation */}
      <section className="branches-invitation">
        <span className="branches-label">YOU ARE WELCOME</span>

        <h2>We Look Forward to Worshipping With You</h2>

        <p>
          Join us as we grow together in faith,
          love and service to God.
        </p>

        <Link to="/contact" className="branches-contact-button">
          Contact Our Church
        </Link>
      </section>

    </div>
  )
}

export default Branches
