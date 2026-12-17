
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <div className="about-page">

      {/* Page introduction */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-page-label">GET TO KNOW US</span>

          <h1>About Divine Harvesters</h1>

          <p>
            A church family committed to worshipping God,
            growing in faith and sharing His love with the world.
          </p>

          <Link to="/branches" className="about-hero-button">
            Find a Church Near You
          </Link>
        </div>
      </section>

      {/* Church story */}
      <section className="church-story">
        <div className="story-image">
          <img
            src="/images/hero-congregation.jpg"
            alt="Church congregation gathered together"
          />
        </div>

        <div className="story-content">
          <span className="about-page-label">OUR STORY</span>

          <h2>A Family United in Christ</h2>

          <p>
            Divine Harvesters Christian Ministries exists to
            bring people together in faith, worship and fellowship.
          </p>

          <p>
            We believe in the transforming power of God's Word
            and the importance of building a community where
            people can discover their purpose, grow spiritually
            and serve others.
          </p>

          <p>
            Our desire is to see lives transformed through
            the love, grace and truth of Jesus Christ.
          </p>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="mission-vision">
        <div className="mission-card">
          <span className="mission-number">01</span>
          <h2>Our Mission</h2>
          <p>
            To share the Gospel of Jesus Christ, nurture believers
            through God's Word and equip people to serve God
            and their communities.
          </p>
        </div>

        <div className="vision-card">
          <span className="mission-number">02</span>
          <h2>Our Vision</h2>
          <p>
            To build a Christ-centred community of transformed
            lives, growing in faith and reaching others with
            the love of God.
          </p>
        </div>
      </section>

      {/* Core values */}
      <section className="core-values">
        <div className="values-heading">
          <span className="about-page-label">WHAT GUIDES US</span>
          <h2>Our Core Values</h2>
          <p>
            The principles that shape our faith, our service
            and the way we live together.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-item">
            <span>01</span>
            <h3>Faith</h3>
            <p>Living by faith and trusting in God's promises.</p>
          </article>

          <article className="value-item">
            <span>02</span>
            <h3>Love</h3>
            <p>Showing the love of Christ to everyone.</p>
          </article>

          <article className="value-item">
            <span>03</span>
            <h3>Integrity</h3>
            <p>Living with honesty, humility and godly character.</p>
          </article>

          <article className="value-item">
            <span>04</span>
            <h3>Service</h3>
            <p>Using our gifts to serve God and others.</p>
          </article>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="about-invitation">
        <span className="about-page-label">YOU ARE WELCOME</span>
        <h2>There Is a Place for You Here</h2>
        <p>
          Come worship, grow and experience fellowship
          with the Divine Harvesters church family.
        </p>

        <Link to="/contact" className="about-hero-button">
          Connect With Us
        </Link>
      </section>

    </div>
  )
}

export default About
