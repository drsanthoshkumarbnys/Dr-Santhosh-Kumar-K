import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { useState } from 'react'

function Contact() {
  const [messageForm, setMessageForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setMessageForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Message submitted:', messageForm)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setMessageForm({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-bg via-white to-secondary/20 py-20">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Get in touch with us. We're here to help you on your wellness journey.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-primary mb-8">Get In Touch</h2>

            <div className="flex items-start gap-4">
              <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Phone</h3>
                <a href="tel:+91" className="text-gray-600 hover:text-primary transition">
                  +91 XXXXX XXXXX
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Email</h3>
                <a href="mailto:yourmail@gmail.com" className="text-gray-600 hover:text-primary transition">
                  yourmail@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Address</h3>
                <p className="text-gray-600">Clinic Address<br />City, State PIN</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Clinic Hours</h3>
                <p className="text-gray-600">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: By Appointment
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/91"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-primary"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-bg rounded-2xl p-12 text-center">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-primary mb-2">Message Sent!</h3>
                <p className="text-gray-600">
                  Thank you for reaching out. We'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-bg rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">Send us a Message</h3>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={messageForm.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={messageForm.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={messageForm.subject}
                      onChange={handleChange}
                      required
                      placeholder="Message subject"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={messageForm.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message"
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary py-3 font-semibold text-lg hover:shadow-lg transition"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-100">
        <div className="container">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Visit Our Clinic</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg h-96">
            {/* Google Maps Embed - Replace with actual map */}
            <div className="w-full h-full bg-gradient-to-br from-secondary/30 to-primary/20 flex items-center justify-center">
              <div className="text-center text-primary">
                <MapPin size={48} className="mx-auto mb-4" />
                <p className="text-lg font-semibold">
                  Embed your Google Maps location here
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Clinic Address, City, State PIN
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
