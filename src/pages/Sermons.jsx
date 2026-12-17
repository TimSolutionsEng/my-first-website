
import { Link } from 'react-router-dom'
import './Sermons.css'

function Sermons() {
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
            Watch or listen to teachings from Divine Harvesters
            Christian Ministries.
          </p>
        </div>

        <div className="sermons-empty">
          <div className="sermons-empty-icon">▶</div>

          <h3>Sermons Coming Soon</h3>

          <p>
            Our messages, recordings, speakers and
            sermon descriptions will appear here.
          </p>
        </div>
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
