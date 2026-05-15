import { CheckCircle } from 'lucide-react'

function WhyChooseUs() {
  const points = [
    'Drugless Natural Healing',
    'Personalized Treatment Plans',
    'Certified BNYS Doctor',
    'Holistic Wellness Approach',
    'Online & Offline Consultation',
    'Evidence-Based Methods'
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We combine ancient wisdom with modern science to provide you with the best natural healing experience.
            </p>
            <div className="space-y-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-4">
                  <CheckCircle className="text-primary flex-shrink-0" size={24} />
                  <span className="text-lg text-gray-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/30 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-7xl mb-4">✨</div>
              <p className="text-primary font-semibold text-xl">Excellence in Care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
