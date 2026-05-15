import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Instagram, Facebook, Leaf } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={32} />
              <h3 className="text-2xl font-bold">Aara</h3>
            </div>
            <p className="text-secondary text-sm leading-relaxed">
              Certified BNYS Doctor providing holistic healing through yoga, naturopathy, and lifestyle correction.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-secondary hover:text-white transition duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary hover:text-white transition duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-secondary hover:text-white transition duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-secondary hover:text-white transition duration-300">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-secondary">Yoga Therapy</li>
              <li className="text-secondary">Naturopathy</li>
              <li className="text-secondary">Diet & Nutrition</li>
              <li className="text-secondary">Stress Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <a href="tel:+91" className="text-secondary hover:text-white transition">
                  +91 XXXXX XXXXX
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:yourmail@gmail.com" className="text-secondary hover:text-white transition">
                  yourmail@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span className="text-secondary">Clinic Address</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-secondary py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex gap-6 mb-4 md:mb-0">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-white transition duration-300"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-white transition duration-300"
            >
              <Facebook size={24} />
            </a>
          </div>
          <div className="text-center md:text-right text-sm text-secondary">
            <p>&copy; {currentYear} Aara Nature Cure & Yoga Clinic. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
