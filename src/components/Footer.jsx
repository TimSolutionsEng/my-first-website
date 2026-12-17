
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">

        <div className="footer-brand">
          <h2>Divine Harvesters</h2>
          <p>Christian Ministries</p>
          <p>Growing in faith. Serving with love.</p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/branches">Our Branches</Link>
          <Link to="/sermons">Sermons</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Our Community</h3>
          <Link to="/ministries">Ministries</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/events">Events</Link>
          <Link to="/media">Media</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Divine Harvesters Christian Ministries.
          All rights reserved.
        </p>

        <div className="developer-credit">
          <span>Developed by</span>
          <strong>Mukisa Timothy</strong>

          <div className="developer-links">
            <a
              href="https://github.com/TimSolutionsEng"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/mukisa-timothy"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
