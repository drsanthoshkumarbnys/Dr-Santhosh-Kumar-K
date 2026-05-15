import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-bg via-white to-secondary/20 flex items-center">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight mb-4">
              Heal Naturally with Yoga & Naturopathy
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Certified BNYS Doctor | Holistic Healing | Personalized Wellness Care
            </p>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
            Experience transformative natural healing through evidence-based yoga therapy, naturopathy, and lifestyle correction. Personalized care for your wellness journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/appointment"
              className="btn-primary inline-block text-center"
            >
              Book Appointment
            </Link>
            <a
              href="https://wa.me/91"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline inline-flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp Consultation
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-3xl overflow-hidden shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-primary/80 to-secondary/80 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🧘</div>
                <p className="text-2xl font-semibold">Nature Cure</p>
                <p className="text-lg opacity-90 mt-2">Yoga & Naturopathy</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary/30 rounded-full blur-3xl"></div>
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
