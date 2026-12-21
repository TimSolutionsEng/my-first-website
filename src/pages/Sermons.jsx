
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublishedSermons } from '../services/sermons'
import './Sermons.css'

function Sermons() {
  const [sermons, setSermons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedSermon, setExpandedSermon] = useState(null)

  useEffect(() => {
    async function loadSermons() {
      try {
        const publishedSermons = await getPublishedSermons()

        setSermons(
          publishedSermons.sort((a, b) =>
            (b.date || '').localeCompare(a.date || '')
          )
        )
      } catch (error) {
        console.error('Unable to load published sermons:', error)
        setError('We could not load the sermons at the moment. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadSermons()
  }, [])

  const filteredSermons = sermons.filter((sermon) => {
    const searchText = searchTerm.toLowerCase()

    const searchableContent = [
      sermon.title,
      sermon.preacher,
      ...(Array.isArray(sermon.verses) ? sermon.verses : []),
    ]
      .join(' ')
      .toLowerCase()

    return searchableContent.includes(searchText)
  })

  function toggleSermon(sermonId) {
    setExpandedSermon((currentId) =>
      currentId === sermonId ? null : sermonId
    )
  }

  return (
    <div className="sermons-page">

      {/* Page introduction */}
      <section className="sermons-hero">
        <div className="sermons-hero-content">
          <span className="sermons-label">GROW THROUGH THE WORD</span>

          <h1>Sermons & Teachings</h1>

          <p>
            Discover biblical messages and teachings
            to strengthen your faith and encourage
            your walk with Jesus Christ.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="sermons-intro">
        <span className="sermons-label">THE WORD OF GOD</span>

        <h2>Faith Comes Through Hearing</h2>

        <p>
          Explore teachings from our church leaders
          and discover biblical truths that encourage
          spiritual growth and a deeper relationship with God.
        </p>
      </section>

      {/* Sermon library */}
      <section className="sermons-library">
        <div className="sermons-library-heading">
          <span className="sermons-label">MESSAGE LIBRARY</span>

          <h2>Explore Our Messages</h2>

          <p>
            Read biblical teachings and grow through
            the wisdom and truth of God's Word.
          </p>
        </div>

        {/* Sermon search */}
        {!loading && !error && sermons.length > 0 && (
          <div className="sermons-search">
            <input
              type="search"
              placeholder="Search by title, preacher or Bible reference..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search sermons"
            />
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="sermons-empty">
            <h3>Loading Sermons...</h3>
            <p>Please wait while we retrieve our messages.</p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="sermons-empty">
            <h3>Unable to Load Sermons</h3>
            <p>{error}</p>
          </div>
        )}

        {/* No published sermons */}
        {!loading && !error && sermons.length === 0 && (
          <div className="sermons-empty">
            <div className="sermons-empty-icon">✦</div>

            <h3>Sermons Coming Soon</h3>

            <p>
              Our biblical teachings and sermon notes
              will appear here as they are published.
              Please check back soon.
            </p>
          </div>
        )}

        {/* No search results */}
        {!loading && !error && sermons.length > 0 && filteredSermons.length === 0 && (
          <div className="sermons-empty">
            <h3>No Sermons Found</h3>
            <p>
              We could not find a sermon matching
              "{searchTerm}". Try another search.
            </p>
          </div>
        )}

        {/* Published sermons */}
        {!loading && !error && filteredSermons.length > 0 && (
          <div className="sermons-list">
            {filteredSermons.map((sermon) => {
              const isExpanded = expandedSermon === sermon.id

              return (
                <article className="sermon-public-card" key={sermon.id}>
                  <div className="sermon-public-content">
                    <span className="sermon-public-label">
                      SERMON & TEACHING
                    </span>

                    <h3>{sermon.title}</h3>

                    <div className="sermon-public-meta">
                      <span>
                        <strong>Preacher:</strong> {sermon.preacher}
                      </span>

                      <span>
                        <strong>Date:</strong> {sermon.date}
                      </span>
                    </div>

                    {Array.isArray(sermon.verses) && sermon.verses.length > 0 && (
                      <div className="sermon-public-verses">
                        <strong>Bible References</strong>
                        <p>{sermon.verses.join(' • ')}</p>
                      </div>
                    )}

                    <p className="sermon-public-summary">
                      {sermon.summary}
                    </p>

                    {isExpanded && (
                      <div className="sermon-full-notes">
                        <h4>Key Teaching Points</h4>

                        {Array.isArray(sermon.keyPoints) && sermon.keyPoints.length > 0 ? (
                          <ol>
                            {sermon.keyPoints.map((point, index) => (
                              <li key={`${sermon.id}-point-${index}`}>
                                {point}
                              </li>
                            ))}
                          </ol>
                        ) : (
                          <p>No teaching points have been added.</p>
                        )}

                        <h4>Sermon Summary</h4>
                        <p>{sermon.summary}</p>
                      </div>
                    )}

                    <button
                      type="button"
                      className="sermon-read-button"
                      onClick={() => toggleSermon(sermon.id)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? 'Close Sermon Notes' : 'Read Full Sermon'}
                      <span>{isExpanded ? '−' : '+'}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Scripture */}
      <section className="sermons-scripture">
        <span className="sermons-label">BUILT ON THE WORD</span>

        <blockquote>
          "So then faith comes by hearing, and hearing
          by the word of God."
        </blockquote>

        <p>Romans 10:17 (NKJV)</p>
      </section>

      {/* Closing invitation */}
      <section className="sermons-invitation">
        <span className="sermons-label">KEEP GROWING</span>

        <h2>Let the Word Transform Your Life</h2>

        <p>
          Continue growing in faith through fellowship,
          worship and the study of God's Word.
        </p>

        <Link to="/contact" className="sermons-button">
          Connect With Us
        </Link>
      </section>

    </div>
  )
}

export default Sermons
