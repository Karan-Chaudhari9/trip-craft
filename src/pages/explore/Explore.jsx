import React, { useState } from 'react'

function Explore() {
  const [selectedCategory, setSelectedCategory] = useState('trending')

  const categories = [
    { id: 'trending', label: 'Trending', icon: '🔥' },
    { id: 'beaches', label: 'Beaches', icon: '🏖️' },
    { id: 'mountains', label: 'Mountains', icon: '⛰️' },
    { id: 'cities', label: 'Cities', icon: '🏙️' },
    { id: 'adventure', label: 'Adventure', icon: '🧗' },
    { id: 'culture', label: 'Culture', icon: '🏛️' }
  ]

  const destinations = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'trending',
      rating: 4.8,
      reviews: 1247,
      price: '₹45,999',
      originalPrice: '₹65,999',
      duration: '6 Days',
      description: 'Tropical paradise with pristine beaches and rich culture'
    },
    {
      id: 2,
      name: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'mountains',
      rating: 4.9,
      reviews: 892,
      price: '₹89,999',
      originalPrice: '₹1,25,000',
      duration: '8 Days',
      description: 'Majestic mountains and world-class skiing'
    },
    {
      id: 3,
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'cities',
      rating: 4.7,
      reviews: 2156,
      price: '₹75,999',
      originalPrice: '₹95,000',
      duration: '7 Days',
      description: 'Modern metropolis with ancient traditions'
    },
    {
      id: 4,
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1514282401047-79a2224b99c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'beaches',
      rating: 4.9,
      reviews: 1567,
      price: '₹1,25,000',
      originalPrice: '₹1,75,000',
      duration: '5 Days',
      description: 'Crystal clear waters and overwater villas'
    },
    {
      id: 5,
      name: 'New Zealand',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'adventure',
      rating: 4.8,
      reviews: 743,
      price: '₹1,45,000',
      originalPrice: '₹1,85,000',
      duration: '10 Days',
      description: 'Adventure capital with stunning landscapes'
    },
    {
      id: 6,
      name: 'Rome, Italy',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'culture',
      rating: 4.6,
      reviews: 1892,
      price: '₹65,999',
      originalPrice: '₹85,000',
      duration: '6 Days',
      description: 'Eternal city with rich history and art'
    }
  ]

  const filteredDestinations = selectedCategory === 'trending' 
    ? destinations 
    : destinations.filter(dest => dest.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore the World</h1>
          <p className="text-xl text-gray-600">Discover amazing destinations and find your next adventure</p>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700">
                  {destination.duration}
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700 flex items-center space-x-1">
                  <span className="text-yellow-500">★</span>
                  <span>{destination.rating}</span>
                  <span className="text-gray-500">({destination.reviews})</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h3>
                <p className="text-gray-600 mb-4">{destination.description}</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">{destination.price}</span>
                    <span className="text-gray-400 line-through ml-2">{destination.originalPrice}</span>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Deals */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Deals</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Summer Sale</h3>
              <p className="text-orange-100 mb-6">Get up to 40% off on selected destinations</p>
              <button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                Explore Deals
              </button>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Weekend Getaways</h3>
              <p className="text-blue-100 mb-6">Perfect short trips for busy professionals</p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                View Trips
              </button>
            </div>
          </div>
        </div>

        {/* Travel Tips */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Travel Tips & Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✈️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Best Time to Travel</h3>
              <p className="text-gray-600">Discover the perfect seasons for your dream destinations</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Budget Planning</h3>
              <p className="text-gray-600">Smart tips to make your travel budget go further</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🎒</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Packing Guide</h3>
              <p className="text-gray-600">Essential packing tips for every type of trip</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Explore 