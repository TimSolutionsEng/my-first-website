
import { NavLink } from 'react-router-dom'

function Navbar() {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Branches', path: '/branches' },
    { name: 'Leadership', path: '/leadership' },
    { name: 'Ministries', path: '/ministries' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Media', path: '/media' },
    { name: 'Events', path: '/events' },
    { name: 'Announcements', path: '/announcements' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="site-header">
      <div className="navbar container">

        <NavLink
          to="/"
          className="brand"
          aria-label="Divine Harvesters Christian Ministries home"
        >
          <div className="brand-logo-frame">
            <img
              src="/images/church-logo.png"
              alt="Divine Harvesters Christian Ministries logo"
              className="brand-logo"
            />
          </div>

          <div className="brand-copy">
            <span className="brand-eyebrow">WELCOME TO</span>
            <span className="brand-name">DIVINE HARVESTERS</span>
            <span className="brand-subtitle">
              CHRISTIAN MINISTRIES
            </span>
            <span className="brand-divider"></span>
          </div>
        </NavLink>

        <div className="navbar-decoration">
          <span></span>
          <span className="decoration-diamond">◆</span>
          <span></span>
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  )
}

export default Navbar
