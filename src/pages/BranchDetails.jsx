
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBranchBySlug } from '../services/branches'
import './BranchDetails.css'

function BranchDetails() {
  const { branchSlug } = useParams()
  const [branch, setBranch] = useState(null)
  const [loadedSlug, setLoadedSlug] = useState(null)

  useEffect(() => {
    let isMounted = true

    getBranchBySlug(branchSlug)
      .then((data) => {
        if (isMounted) {
          setBranch(data)
          setLoadedSlug(branchSlug)
        }
      })
      .catch((error) => {
        console.error('Unable to load branch details:', error)

        if (isMounted) {
          setBranch(null)
          setLoadedSlug(branchSlug)
        }
      })

    return () => {
      isMounted = false
    }
  }, [branchSlug])

  const loading = loadedSlug !== branchSlug

  if (loading) {
    return <p className="branch-loading">Loading branch information...</p>
  }

  if (!branch) {
    return (
      <section className="branch-not-found">
        <h1>Branch Not Found</h1>
        <p>We could not find the church branch you requested.</p>
        <Link to="/branches">View All Branches</Link>
      </section>
    )
  }

  return (
    <div className="branch-details-page">

      {/* Branch hero */}
      <section
        className="branch-details-hero"
        style={
          branch.image
            ? {
                backgroundImage: `linear-gradient(rgba(15,31,23,.78), rgba(15,31,23,.85)), url("${branch.image}")`,
              }
            : {}
        }
      >
        <div className="branch-details-hero-content">
          <span className="branch-details-label">OUR CHURCH FAMILY</span>
          <h1>{branch.name}</h1>
          <p>{branch.location}</p>
        </div>
      </section>

      {/* Branch introduction */}
      <section className="branch-introduction">
        {branch.image && (
          <div className="branch-intro-image">
            <img src={branch.image} alt={branch.name} />
          </div>
        )}

        <div className="branch-intro-content">
          <span className="branch-details-label">WELCOME TO OUR BRANCH</span>
          <h2>A Place to Worship and Grow</h2>
          <p>{branch.description}</p>
          <p>
            We welcome you to join our church family
            for worship, fellowship and spiritual growth.
          </p>
        </div>
      </section>

      {/* Branch information */}
      <section className="branch-information">
        <div className="branch-information-heading">
          <span className="branch-details-label">PLAN YOUR VISIT</span>
          <h2>Branch Information</h2>
          <p>Everything you need to know before visiting us.</p>
        </div>

        <div className="branch-information-grid">

          <article className="branch-info-card">
            <span className="branch-info-icon">✦</span>
            <h3>Branch Pastor</h3>
            <p>{branch.pastor || 'Information coming soon.'}</p>
          </article>

          <article className="branch-info-card">
            <span className="branch-info-icon">◷</span>
            <h3>Service Times</h3>

            {Array.isArray(branch.serviceTimes) &&
            branch.serviceTimes.length > 0 ? (
              branch.serviceTimes.map((service, index) => (
                <p key={index}>{service}</p>
              ))
            ) : branch.serviceTimes ? (
              <p>{branch.serviceTimes}</p>
            ) : (
              <p>Service schedules will be announced soon.</p>
            )}
          </article>

          <article className="branch-info-card">
            <span className="branch-info-icon">⌖</span>
            <h3>Location</h3>
            <p>{branch.location}</p>

            {branch.directionsUrl && (
              <a
                href={branch.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get Directions →
              </a>
            )}
          </article>

          <article className="branch-info-card">
            <span className="branch-info-icon">☎</span>
            <h3>Contact</h3>
            <p>{branch.phone || 'Contact information coming soon.'}</p>
            {branch.email && <p>{branch.email}</p>}
          </article>

        </div>
      </section>

      {/* Closing invitation */}
      <section className="branch-details-invitation">
        <span className="branch-details-label">YOU ARE WELCOME</span>
        <h2>We Would Love to See You</h2>
        <p>Come and worship with us. There is a place for you here.</p>

        <Link to="/contact" className="branch-details-button">
          Contact Us
        </Link>

        <Link to="/branches" className="branch-back-link">
          Explore Other Branches
        </Link>
      </section>

    </div>
  )
}

export default BranchDetails
