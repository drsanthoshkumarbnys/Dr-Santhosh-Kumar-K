import { Link } from 'react-router-dom'
import { Flower, Leaf, Apple, Brain, Activity, Heart, ArrowRight } from 'lucide-react'

function ServicesGrid() {
  const services = [
    {
      name: 'Yoga Therapy',
      icon: Flower,
      description: 'Therapeutic yoga practices for physical and mental wellness'
    },
    {
      name: 'Naturopathy Treatments',
      icon: Leaf,
      description: 'Natural healing through hydrotherapy, mud therapy, and more'
    },
    {
      name: 'Diet & Nutrition',
      icon: Apple,
      description: 'Personalized nutrition plans for optimal health'
    },
    {
      name: 'Stress Management',
      icon: Brain,
      description: 'Holistic techniques to reduce stress and anxiety'
    },
    {
      name: 'Pain Management',
      icon: Activity,
      description: 'Natural solutions for chronic and acute pain'
    },
    {
      name: 'Lifestyle Counseling',
      icon: Heart,
      description: 'Guidance for sustainable healthy lifestyle changes'
    }
  ]

  return (
    <section className="py-20 bg-bg">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive holistic healthcare solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div key={index} className="card group hover:border-l-4 hover:border-l-primary">
                <div className="mb-4">
                  <Icon className="text-primary w-12 h-12 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">{service.name}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 btn-primary hover:gap-3 transition-all"
          >
            View All Services <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
