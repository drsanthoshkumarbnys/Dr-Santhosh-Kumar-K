import { Award, Heart, Zap, Users, GraduationCap, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

function About() {
  const qualifications = [
    {
      icon: GraduationCap,
      title: 'BNYS Degree',
      description: 'Bachelor of Naturopathy and Yogic Sciences'
    },
    {
      icon: Award,
      title: 'Specialized Training',
      description: 'Advanced certification in holistic healthcare'
    },
    {
      icon: Zap,
      title: 'Continuous Learning',
      description: 'Regular updates on latest wellness practices'
    }
  ]

  const specializations = [
    'Yoga Therapy',
    'Lifestyle Disorders',
    'Naturopathy',
    'Stress Management',
    'Pain Management',
    'Nutrition Counseling'
  ]

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-br from-bg via-white to-secondary/20 flex items-center">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                About Doctor
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Certified Naturopathy and Yoga Physician dedicated to providing evidence-based holistic healthcare through yoga therapy, nutrition, hydrotherapy, lifestyle correction, and natural healing.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                With a passion for natural healing and years of dedicated practice, I combine ancient wisdom with modern scientific understanding to help you achieve optimal wellness.
              </p>
            </div>
            <div className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center shadow-xl">
              <div className="text-center text-white">
                <div className="text-7xl mb-4">👨‍⚕️</div>
                <p className="text-2xl font-semibold">Certified Doctor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="section-title mb-16">Qualifications & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {qualifications.map((qual, index) => {
              const Icon = qual.icon
              return (
                <div key={index} className="card text-center">
                  <Icon className="text-primary w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">{qual.title}</h3>
                  <p className="text-gray-600">{qual.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 bg-bg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-square bg-gradient-to-br from-secondary/40 to-primary/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-4">🌱</div>
                <p className="text-primary font-semibold text-xl">Specialized Care</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-8">Areas of Specialization</h2>
              <div className="grid grid-cols-2 gap-4">
                {specializations.map((spec, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-lg text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card">
              <Target className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-2xl font-semibold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To promote holistic health and wellness through natural healing methods, empowering individuals to take control of their health and achieve lasting wellbeing through yoga, naturopathy, and lifestyle transformation.
              </p>
            </div>
            <div className="card">
              <Heart className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-2xl font-semibold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To create a healthier society where natural healing is accessible to everyone, where individuals understand their body's inherent capacity to heal, and where wellness is a way of life, not just the absence of disease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-darkGreen text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Health?</h2>
          <p className="text-lg text-secondary mb-8">Book your personalized consultation today</p>
          <Link
            to="/appointment"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition duration-300"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
