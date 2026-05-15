import { Link } from 'react-router-dom'
import { ArrowRight, Award, Users, Leaf } from 'lucide-react'

function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="aspect-square bg-gradient-to-br from-secondary/30 to-primary/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🌿</div>
                <p className="text-primary font-semibold text-xl">Holistic Wellness</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">About Doctor</h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Certified Naturopathy and Yoga Physician providing evidence-based holistic healthcare through yoga therapy, nutrition, hydrotherapy, lifestyle correction, and natural healing.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Award className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Certified BNYS</h3>
                  <p className="text-gray-600">Bachelor of Naturopathy and Yogic Sciences qualification</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Leaf className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Natural Approach</h3>
                  <p className="text-gray-600">Drugless healing using time-tested natural methods</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Personalized Care</h3>
                  <p className="text-gray-600">Customized treatment plans based on individual needs</p>
                </div>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 btn-primary hover:gap-3 transition-all"
            >
              Learn More <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview
