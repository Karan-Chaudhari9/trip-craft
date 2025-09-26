import React, { useState } from 'react'

function Travel() {
  const [selectedType, setSelectedType] = useState('packages')

  const travelTypes = [
    { id: 'packages', label: 'Travel Packages', icon: '🎒' },
    { id: 'itineraries', label: 'Custom Itineraries', icon: '🗺️' },
    { id: 'group', label: 'Group Tours', icon: '👥' },
    { id: 'luxury', label: 'Luxury Travel', icon: '💎' }
  ]

  const packages = [
    {
      id: 1,
      name: 'European Adventure',
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '12 Days',
      destinations: ['Paris', 'Rome', 'Barcelona', 'Amsterdam'],
      price: '₹1,85,000',
      originalPrice: '₹2,25,000',
      rating: 4.8,
      reviews: 342,
      highlights: ['Eiffel Tower', 'Colosseum', 'Sagrada Familia', 'Canal Cruise'],
      includes: ['Flights', 'Hotels', 'Transfers', 'Guided Tours', 'Breakfast']
    },
    {
      id: 2,
      name: 'Southeast Asia Explorer',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '15 Days',
      destinations: ['Bangkok', 'Singapore', 'Kuala Lumpur', 'Bali'],
      price: '₹1,45,000',
      originalPrice: '₹1,85,000',
      rating: 4.7,
      reviews: 289,
      highlights: ['Temples', 'Marina Bay', 'Petronas Towers', 'Beaches'],
      includes: ['Flights', 'Hotels', 'Transfers', 'Guided Tours', 'Meals']
    },
    {
      id: 3,
      name: 'Australian Outback',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '10 Days',
      destinations: ['Sydney', 'Melbourne', 'Gold Coast', 'Uluru'],
      price: '₹2,15,000',
      originalPrice: '₹2,65,000',
      rating: 4.9,
      reviews: 156,
      highlights: ['Opera House', 'Great Ocean Road', 'Surfing', 'Ayers Rock'],
      includes: ['Flights', 'Hotels', 'Transfers', 'Adventure Activities', 'Breakfast']
    }
  ]

  const itineraries = [
    {
      id: 1,
      name: 'Japan Cherry Blossom',
      duration: '8 Days',
      price: '₹95,000',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Experience the magical cherry blossom season in Japan'
    },
    {
      id: 2,
      name: 'Swiss Alps Adventure',
      duration: '6 Days',
      price: '₹1,25,000',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Skiing and hiking in the beautiful Swiss mountains'
    },
    {
      id: 3,
      name: 'Moroccan Desert',
      duration: '7 Days',
      price: '₹75,000',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Explore the Sahara desert and ancient medinas'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Travel & Tours</h1>
          <p className="text-xl text-gray-600">Curated travel experiences for every type of traveler</p>
        </div>
      </div>

      {/* Travel Types */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          {travelTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                selectedType === type.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span className="text-lg">{type.icon}</span>
              <span>{type.label}</span>
            </button>
          ))}
        </div>

        {/* Travel Packages */}
        {selectedType === 'packages' && (
          <div className="space-y-8">
            {packages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={pkg.image} 
                      alt={pkg.name}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                        <p className="text-gray-600 mb-2">{pkg.duration} • {pkg.destinations.join(', ')}</p>
                        <div className="flex items-center space-x-2 mb-4">
                          <span className="text-yellow-500">★</span>
                          <span className="font-medium">{pkg.rating}</span>
                          <span className="text-gray-500">({pkg.reviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-blue-600">{pkg.price}</div>
                        <div className="text-gray-400 line-through">{pkg.originalPrice}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Highlights</h4>
                        <ul className="space-y-1">
                          {pkg.highlights.map((highlight, index) => (
                            <li key={index} className="text-gray-600 flex items-center">
                              <span className="text-green-500 mr-2">✓</span>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">What's Included</h4>
                        <ul className="space-y-1">
                          {pkg.includes.map((item, index) => (
                            <li key={index} className="text-gray-600 flex items-center">
                              <span className="text-blue-500 mr-2">✓</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors duration-300">
                        View Details
                      </button>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Itineraries */}
        {selectedType === 'itineraries' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {itineraries.map((itinerary) => (
              <div key={itinerary.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <img 
                  src={itinerary.image} 
                  alt={itinerary.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{itinerary.name}</h3>
                  <p className="text-gray-600 mb-4">{itinerary.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">{itinerary.price}</span>
                      <span className="text-gray-500 ml-2">{itinerary.duration}</span>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300">
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Group Tours */}
        {selectedType === 'group' && (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Group Tours Coming Soon</h3>
            <p className="text-gray-600 mb-8">Join exciting group tours with fellow travelers</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Get Notified
            </button>
          </div>
        )}

        {/* Luxury Travel */}
        {selectedType === 'luxury' && (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Luxury Travel Experiences</h3>
            <p className="text-gray-600 mb-8">Premium travel experiences for discerning travelers</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Contact Us
            </button>
          </div>
        )}

        {/* Why Choose Us */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Our Travel Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✈️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Planning</h3>
              <p className="text-gray-600">Curated itineraries by travel experts</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Prices</h3>
              <p className="text-gray-600">Competitive rates and exclusive deals</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock assistance</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Assured</h3>
              <p className="text-gray-600">Verified accommodations and services</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Travel 