import { Link, useLocation, useNavigate } from 'react-router-dom'
import React from 'react'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How It Works' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const onNav = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const href = (e.currentTarget.getAttribute('href') || '').trim()
    if (href.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      } else {
        const id = href.slice(1)
        if (location.pathname !== '/') {
          navigate('/', { state: { scrollTo: id } })
        }
      }
    }
  }
  return (
  <header className="sticky top-0 z-[2000] bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg flex items-center gap-2">
          <span>⚡</span>
          <span>EV Charger Locator</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={onNav} className="hover:text-primary">
              {l.label}
            </a>
          ))}
          <Link to="/map" className="ml-2 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-dark">
            Explore Chargers
          </Link>
        </nav>
        <div className="md:hidden">
          <Link to="/map" className="px-3 py-2 rounded-md bg-primary text-white">
            Explore
          </Link>
        </div>
      </div>
    </header>
  )
}
