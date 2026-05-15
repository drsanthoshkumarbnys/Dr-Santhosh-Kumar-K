import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      review: 'Excellent improvement in stress and sleep through yoga therapy. The personalized approach made all the difference.',
      rating: 5
    },
    {
      name: 'Rajesh Patel',
      review: 'Natural treatment helped reduce my chronic pain effectively. Highly recommend this clinic!',
      rating: 5
    },
    {
      name: 'Anjali Reddy',
      review: 'The holistic approach to wellness has changed my life. Finally feeling energetic and healthy!',
      rating: 5
    },
    {
      name: 'Vikram Kumar',
      review: 'Professional and caring treatment. The lifestyle counseling was exactly what I needed.',
      rating: 5
    }
  ]

  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-bg">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="section-title">Patient Testimonials</h2>
          <p className="section-subtitle">Hear from those who've experienced transformation</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative">
            {/* Testimonial Card */}
            <div className="card bg-white">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">
                "{testimonials[current].review}"
              </p>
              <p className="text-primary font-semibold text-lg">
                {testimonials[current].name}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prev}
                className="p-3 rounded-full bg-primary text-white hover:bg-darkGreen transition duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-3 h-3 rounded-full transition duration-300 ${
                      index === current ? 'bg-primary w-8' : 'bg-secondary'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full bg-primary text-white hover:bg-darkGreen transition duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
