import { Link } from 'react-router-dom'
import { CheckCircle, Zap } from 'lucide-react'

function Services() {
  const serviceCategories = [
    {
      category: 'Yoga Therapy',
      treatments: [
        'Back Pain & Spinal Health',
        'Stress & Anxiety Management',
        'Obesity & Weight Management',
        'Diabetes Support & Management',
        'PCOS Support & Treatment',
        'Arthritis & Joint Pain',
        'Respiratory Health'
      ]
    },
    {
      category: 'Naturopathy',
      treatments: [
        'Hydrotherapy',
        'Mud Therapy',
        'Massage Therapy',
        'Fasting Therapy',
        'Diet Therapy',
        'Herbal Remedies',
        'Detoxification Programs'
      ]
    },
    {
      category: 'Holistic Wellness',
      treatments: [
        'Lifestyle Counseling',
        'Nutrition Planning',
        'Sleep Optimization',
        'Energy Restoration',
        'Emotional Balance',
        'Mind-Body Integration',
        'Preventive Health'
      ]
    }
  ]

  const benefits = [
    'Naturally improve energy and vitality',
    'Reduce chronic pain without medication',
    'Enhance mental clarity and focus',
    'Better sleep quality',
    'Boost immunity naturally',
    'Sustainable weight management',
    'Emotional and mental wellness'
  ]

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-br from-bg via-white to-secondary/20 flex items-center">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              Comprehensive Services
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Evidence-based natural healing through yoga therapy, naturopathy, and holistic wellness programs designed for your unique health needs.
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="section-title mb-16">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviceCategories.map((cat, index) => (
              <div key={index} className="card">
                <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                  <Zap size={28} />
                  {cat.category}
                </h3>
                <ul className="space-y-3">
                  {cat.treatments.map((treatment, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-bg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/30 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-4">💪</div>
                <p className="text-primary font-semibold text-xl">Transformation Awaits</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-8">Benefits You'll Experience</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <CheckCircle className="text-primary flex-shrink-0" size={24} />
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="section-title mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Consultation', desc: 'Initial assessment of your health condition' },
              { step: '2', title: 'Evaluation', desc: 'Detailed analysis and understanding needs' },
              { step: '3', title: 'Planning', desc: 'Personalized treatment plan creation' },
              { step: '4', title: 'Treatment', desc: 'Begin your natural healing journey' }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="card text-center">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 w-6 h-1 bg-primary transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-darkGreen text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Begin Your Wellness Journey</h2>
          <p className="text-lg text-secondary mb-8">Schedule your consultation with our certified BNYS doctor</p>
          <Link
            to="/appointment"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition duration-300 text-lg"
          >
            Book Your Service Today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services
