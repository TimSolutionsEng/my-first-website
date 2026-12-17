
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
import {
  getHomepageSlides,
  getHomepageWelcome,
  getHomepageAbout,
} from '../services/homepage'

function Home() {
  const [slides, setSlides] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [about, setAbout] = useState(null)
  const [welcome, setWelcome] = useState(null)

  // Retrieve homepage slides.
  useEffect(() => {
    let isMounted = true

    getHomepageSlides().then((data) => {
      if (isMounted) {
        setSlides(data)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  // Retrieve homepage About content.
  useEffect(() => {
    let isMounted = true

    getHomepageAbout().then((data) => {
      if (isMounted) {
        setAbout(data)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  // Retrieve homepage welcome content.
  useEffect(() => {
    let isMounted = true

    getHomepageWelcome().then((data) => {
      if (isMounted) {
        setWelcome(data)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  // Automatically change slides every 5 seconds.
  useEffect(() => {
    if (slides.length < 2) return

    const slideTimer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 5000)

    return () => clearInterval(slideTimer)
  }, [slides])

  if (slides.length === 0 || !welcome || !about) {
    return <p>Loading homepage...</p>
  }

  const activeSlide = slides[activeIndex]

  return (
    <>
      {/* Hero slideshow */}
      <section className="home-hero">
        <div className="hero-slide" key={activeSlide.id}>
          <img
            src={activeSlide.image}
            alt=""
            className="hero-slide-image"
          />

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>{activeSlide.heading}</h1>

            <p>{activeSlide.description}</p>

            <Link to={activeSlide.buttonLink} className="hero-button">
              {activeSlide.buttonText}
            </Link>
          </div>
        </div>

        <div className="hero-controls" aria-label="Slideshow controls">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={
                activeIndex === index
                  ? 'hero-dot active'
                  : 'hero-dot'
              }
              aria-label={`Show slide ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </section>

      {/* Welcome section */}
      <section className="home-welcome">
        <div className="welcome-content">
          <h2>{welcome.heading}</h2>

          <p>{welcome.description}</p>

          <Link to={welcome.buttonLink} className="hero-button">
            {welcome.buttonText}
          </Link>
        </div>
      </section>

      {/* About the church section */}
      <section className="home-about">
        <div className="about-container">
          <div className="about-image">
            <img
              src={about.image}
              alt="Divine Harvesters church congregation"
            />
          </div>

          <div className="about-content">
            <span className="about-label">WHO WE ARE</span>

            <h2>{about.heading}</h2>

            <p>{about.description}</p>

            <Link to={about.buttonLink} className="about-button">
              {about.buttonText}
            </Link>
          </div>
        </div>
      </section>

      {/* Our branches preview */}
      <section className="home-branches">
        <div className="branches-preview">
          <span className="about-label">OUR LOCATIONS</span>

          <h2>One Church, Many Locations</h2>

          <p>
            Wherever you are, there is a place for you to worship,
            grow in faith and fellowship with us.
          </p>

          <Link to="/branches" className="about-button">
            View Our Branches
          </Link>
        </div>
      </section>

      {/* Ministries preview */}
      <section className="home-ministries">
        <div className="ministries-content">
          <span className="about-label">SERVING TOGETHER</span>

          <h2>Find Your Place to Serve</h2>

          <p>
            Discover the different ministries at Divine Harvesters
            Christian Ministries and find opportunities to grow,
            serve and connect with others.
          </p>

          <Link to="/ministries" className="ministries-button">
            Explore Our Ministries
          </Link>
        </div>
      </section>

      {/* Latest sermons preview */}
      <section className="home-sermons">
        <div className="sermons-container">
          <div className="sermons-heading">
            <span className="about-label">GROW THROUGH THE WORD</span>

            <h2>Messages That Inspire and Transform</h2>

            <p>
              Listen to messages from God's Word and grow
              deeper in your faith.
            </p>
          </div>

          <div className="sermons-feature">
            <div className="sermons-feature-content">
              <span className="sermons-tag">LATEST MESSAGES</span>

              <h3>Be Strengthened Through the Word of God</h3>

              <p>
                Discover inspiring biblical teachings and
                messages to encourage your walk with Christ.
              </p>

              <Link to="/sermons" className="sermons-button">
                Explore Our Sermons
              </Link>
            </div>

            <div className="sermons-decoration">
              <span>THE WORD</span>
              <strong>Faith.</strong>
              <strong>Hope.</strong>
              <strong>Love.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming events preview */}
      <section className="home-events">
        <div className="events-container">
          <div className="events-intro">
            <span className="about-label">LIFE IN FELLOWSHIP</span>

            <h2>Gather, Connect and Grow Together</h2>

            <p>
              Be part of what God is doing in our church.
              Join us for worship gatherings, conferences
              and special moments of fellowship.
            </p>

            <Link to="/events" className="events-button">
              View All Events
            </Link>
          </div>

          <div className="events-feature">
            <div className="events-icon">
              <span>✦</span>
            </div>

            <div className="events-feature-content">
              <span className="events-label">CHURCH COMMUNITY</span>

              <h3>There Is a Place for You Here</h3>

              <p>
                Stay connected with upcoming services,
                church gatherings and special events.
              </p>

              <Link to="/events" className="events-text-link">
                Discover Our Events →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Media preview */}
      <section className="home-media">
        <div className="media-container">
          <div className="media-heading">
            <span className="about-label">MOMENTS THAT MATTER</span>

            <h2>Experience Our Church Life</h2>

            <p>
              Relive moments of worship, fellowship and ministry
              through pictures and videos from our church community.
            </p>
          </div>

          <div className="media-gallery">
            <div className="media-card media-card-large">
              <img
                src="/images/hero-worship.jpg"
                alt="Church worship gathering"
              />
              <div className="media-card-overlay">
                <span>WORSHIP</span>
                <h3>Moments in His Presence</h3>
              </div>
            </div>

            <div className="media-card">
              <img
                src="/images/hero-congregation.jpg"
                alt="Church congregation gathering"
              />
              <div className="media-card-overlay">
                <span>FELLOWSHIP</span>
                <h3>Growing Together</h3>
              </div>
            </div>

            <div className="media-card">
              <img
                src="/images/hero-preaching.jpg"
                alt="Church preaching and teaching"
              />
              <div className="media-card-overlay">
                <span>THE WORD</span>
                <h3>Learning and Growing</h3>
              </div>
            </div>
          </div>

          <div className="media-action">
            <Link to="/media" className="media-button">
              Explore Our Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership preview */}
      <section className="home-leadership">
        <div className="leadership-container">
          <div className="leadership-intro">
            <span className="about-label">OUR SPIRITUAL LEADERSHIP</span>

            <h2>Guided by Faith, Serving with Love</h2>

            <p>
              Meet the people entrusted with leading, teaching
              and serving our church community.
            </p>

            <Link to="/leadership" className="leadership-button">
              Meet Our Leaders
            </Link>
          </div>

          <div className="leadership-quote">
            <span className="quote-mark">“</span>

            <blockquote>
              Shepherd the flock of God which is among you,
              serving as overseers, not by compulsion but willingly.
            </blockquote>

            <p>1 Peter 5:2 (NKJV)</p>
          </div>
        </div>
      </section>

      {/* Contact preview */}
      <section className="home-contact">
        <div className="contact-container">
          <div className="contact-content">
            <span className="about-label">WE WOULD LOVE TO HEAR FROM YOU</span>

            <h2>Let's Connect and Grow Together</h2>

            <p>
              Whether you have a question, need prayer or would
              like to visit us, we would be glad to hear from you.
            </p>

            <Link to="/contact" className="contact-button">
              Get in Touch
            </Link>
          </div>

          <div className="contact-details">
            <div className="contact-detail-item">
              <span className="contact-detail-number">01</span>
              <div>
                <h3>Visit Us</h3>
                <p>Find a place to worship and fellowship with us.</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-detail-number">02</span>
              <div>
                <h3>Connect With Us</h3>
                <p>Reach out to our church team.</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-detail-number">03</span>
              <div>
                <h3>Prayer & Support</h3>
                <p>We would be glad to stand with you in prayer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>







    </>
  )
}

export default Home
