import { useState } from 'react'
import { Calendar, Clock, Heart, CheckCircle } from 'lucide-react'

function Appointment() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    healthConcern: '',
    consultationType: 'online'
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        preferredDate: '',
        healthConcern: '',
        consultationType: 'online'
      })
    }, 3000)
  }

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-br from-bg via-white to-secondary/20 flex items-center">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                Book Your Appointment
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Take the first step towards your natural healing journey. Schedule a consultation with our certified BNYS doctor.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Heart className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg text-primary">Personalized Care</h3>
                    <p className="text-gray-600">Customized treatment plans based on your health needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg text-primary">Flexible Scheduling</h3>
                    <p className="text-gray-600">Choose online or offline consultation at your convenience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="text-primary w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-primary mb-2">Appointment Requested!</h3>
                  <p className="text-gray-600 mb-4">
                    Thank you for booking. We'll contact you shortly to confirm your appointment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-bold text-primary mb-6">Consultation Form</h3>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Health Concern *</label>
                    <textarea
                      name="healthConcern"
                      value={formData.healthConcern}
                      onChange={handleChange}
                      required
                      placeholder="Describe your health concerns..."
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Type *</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="consultationType"
                          value="online"
                          checked={formData.consultationType === 'online'}
                          onChange={handleChange}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-gray-700">Online Consultation</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="consultationType"
                          value="offline"
                          checked={formData.consultationType === 'offline'}
                          onChange={handleChange}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-gray-700">Offline Visit</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary py-4 font-semibold text-lg hover:shadow-lg transition"
                  >
                    Book Appointment
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    We'll contact you within 24 hours to confirm your appointment.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Appointment
