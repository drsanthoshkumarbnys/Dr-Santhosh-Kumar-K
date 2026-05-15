import { useState } from 'react'
import { X } from 'lucide-react'

function Gallery() {
  const categories = ['All', 'Yoga Sessions', 'Clinic Photos', 'Workshops', 'Patient Activities']
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  // Sample gallery items - replace with actual images
  const galleryItems = [
    { id: 1, category: 'Yoga Sessions', title: 'Morning Yoga Class', emoji: '🧘' },
    { id: 2, category: 'Yoga Sessions', title: 'Yoga Therapy Session', emoji: '🧘‍♀️' },
    { id: 3, category: 'Clinic Photos', title: 'Clinic Reception', emoji: '🏥' },
    { id: 4, category: 'Clinic Photos', title: 'Treatment Room', emoji: '🛏️' },
    { id: 5, category: 'Workshops', title: 'Health Workshop', emoji: '👥' },
    { id: 6, category: 'Workshops', title: 'Wellness Seminar', emoji: '📚' },
    { id: 7, category: 'Patient Activities', title: 'Group Activities', emoji: '🤝' },
    { id: 8, category: 'Patient Activities', title: 'Community Event', emoji: '🎉' },
  ]

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-bg via-white to-secondary/20 py-20">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            Gallery
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Explore our clinic, yoga sessions, workshops, and patient activities
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-secondary text-gray-700 hover:bg-lightGreen'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-bg">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer overflow-hidden rounded-xl"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/30 to-secondary/40 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 hover:shadow-xl">
                  <div className="text-center">
                    <div className="text-6xl mb-2 group-hover:scale-125 transition-transform">
                      {item.emoji}
                    </div>
                    <p className="text-primary font-semibold group-hover:text-darkGreen">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full" onClick={e => e.stopPropagation()}>
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition"
              >
                <X size={24} className="text-gray-700" />
              </button>
              <div className="aspect-square bg-gradient-to-br from-primary/30 to-secondary/40 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">{selectedImage.emoji}</div>
                  <h2 className="text-2xl font-semibold text-primary">{selectedImage.title}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
