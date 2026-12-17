
import './Contact.css'

function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    alert('Thank you for reaching out! Our contact service will be connected soon.')
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <span>WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Get in Touch</h1>
        <p>
          Whether you have a question, need prayer or simply want to
          connect with us, our doors are open.
        </p>
      </section>

      <section className="contact-intro">
        <span className="contact-label">LET'S CONNECT</span>
        <h2>You Are Always Welcome</h2>
        <p>
          We believe in the power of fellowship and meaningful connections.
          Reach out to us and let us know how we can serve you.
        </p>
      </section>

      <section className="contact-main">
        <div className="contact-details">
          <span className="contact-label">CONTACT INFORMATION</span>
          <h2>We Are Here for You</h2>

          <div className="contact-detail-item">
            <span className="contact-detail-icon">⌖</span>
            <div>
              <h3>Our Location</h3>
              <p>Church address will be updated soon.</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-icon">☎</span>
            <div>
              <h3>Phone</h3>
              <p>Church phone number will be updated soon.</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-icon">✉</span>
            <div>
              <h3>Email</h3>
              <p>Church email address will be updated soon.</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-icon">◷</span>
            <div>
              <h3>Service Times</h3>
              <p>Our service schedules will be published soon.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <span className="contact-label">SEND US A MESSAGE</span>
          <h2>Let's Talk</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              placeholder="What would you like to talk about?"
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              rows="5"
              placeholder="Write your message here..."
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      <section className="contact-location">
        <span className="contact-label">FIND US</span>
        <h2>Our Church Location</h2>
        <p>
          Our church location and directions will be displayed here
          once the official details are added.
        </p>
        <div className="contact-map-placeholder">
          <span>⌖</span>
          <p>Church map coming soon</p>
        </div>
      </section>

      <section className="contact-closing">
        <h2>We Look Forward to Hearing From You.</h2>
        <p>May God's grace and peace be with you.</p>
      </section>
    </div>
  )
}

export default Contact
