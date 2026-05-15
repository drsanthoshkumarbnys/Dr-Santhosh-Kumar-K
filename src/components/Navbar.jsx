import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Leaf } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Appointment', path: '/appointment' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-primary">
          <Leaf size={32} />
          <span className="hidden md:inline">Aara</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-700 hover:text-primary transition duration-300 font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/91"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary hidden lg:block"
          >
            WhatsApp
          </a>
          <Link to="/appointment" className="btn-primary">
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-primary p-2"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bg border-t border-gray-200">
          <div className="container py-4 space-y-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition duration-300 font-medium py-2"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <a
                href="https://wa.me/91"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary block text-center"
              >
                WhatsApp
              </a>
              <Link to="/appointment" className="btn btn-primary block text-center">
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
