import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const toggle = () => setIsOpen(prev => !prev)
  const close = () => setIsOpen(false)

  const links = [
    { to: '/', label: 'ស៊ុប និង សាច់អាំង' },
    { to: '/rice-and-other', label: 'បាយ & ផ្សេងៗ' },
    { to: '/drink', label: 'ភេសជ្ជៈ' },
    { to: '/beers', label: 'ស្រាបៀរ' },
  ]

  return (
    <header className="navbar" role="banner">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand" onClick={close}>
          SreyKeo Coffee &amp; Soup
        </Link>

        <button
          className={`navbar__toggle${isOpen ? ' is-active' : ''}`}
          onClick={toggle}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav className={`navbar__menu${isOpen ? ' is-active' : ''}`} role="navigation">
          <ul className="navbar__list">
            {links.map(link => (
              <li className="navbar__item" key={link.to}>
                <Link
                  to={link.to}
                  className={`navbar__link${location.pathname === link.to ? ' active' : ''}`}
                  onClick={close}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}