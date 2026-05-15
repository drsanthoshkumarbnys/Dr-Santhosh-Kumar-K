import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-darkGreen text-white">
      <div className="container text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Start Your Natural Healing Journey Today
        </h2>
        <p className="text-lg text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
          Take the first step towards holistic wellness. Book your consultation with our certified naturopathy and yoga physician.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/appointment"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition duration-300"
          >
            Book Consultation <ArrowRight size={20} />
          </Link>
          <a
            href="https://wa.me/91"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition duration-300"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
