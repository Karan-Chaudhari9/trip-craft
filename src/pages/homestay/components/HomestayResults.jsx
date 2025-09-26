import React from 'react'
import HomestayCard from './HomestayCard'

function HomestayResults({ homestays, filters, sortBy, onSelectHomestay }) {
  // Filter homestays based on current filters
  const filteredHomestays = homestays.filter(homestay => {
    // Price range filter
    if (homestay.price < filters.priceRange[0] || homestay.price > filters.priceRange[1]) {
      return false
    }

    // Rating filter
    if (filters.rating !== 'all' && homestay.rating < parseFloat(filters.rating)) {
      return false
    }

    // Property type filter
    if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(homestay.propertyType)) {
      return false
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity => 
        homestay.amenities.includes(amenity)
      )
      if (!hasAllAmenities) {
        return false
      }
    }

    return true
  })

  // Sort homestays based on current sort
  const sortedHomestays = [...filteredHomestays].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const handleHomestaySelect = (homestay) => {
    onSelectHomestay(homestay)
  }

  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Available Homestays
            </h2>
            <p className="text-gray-600">
              Found <span className="font-semibold text-orange-500">{sortedHomestays.length}</span> homestays
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Sorted by {sortBy === 'price' ? 'Price (Low to High)' : 
                sortBy === 'price-desc' ? 'Price (High to Low)' :
                sortBy === 'rating' ? 'Rating (High to Low)' :
                sortBy === 'name' ? 'Name (A to Z)' : 'Price'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Homestay Cards Grid */}
      {sortedHomestays.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sortedHomestays.map((homestay, index) => (
            <div
              key={homestay.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <HomestayCard
                homestay={homestay}
                onSelect={handleHomestaySelect}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12 text-center">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">No Homestays Found</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            We couldn't find any homestays matching your criteria. Try adjusting your filters or search for a different location.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <button className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Modify Search
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Load More Button */}
      {sortedHomestays.length > 0 && (
        <div className="text-center mt-10">
          <button className="bg-white border-2 border-orange-400 text-orange-500 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-orange-50 shadow-lg hover:shadow-xl">
            Load More Homestays
          </button>
        </div>
      )}

      {/* Quick Stats */}
      {sortedHomestays.length > 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Lowest Price', value: `₹${Math.min(...sortedHomestays.map(h => h.price)).toLocaleString()}` },
            { label: 'Average Price', value: `₹${Math.round(sortedHomestays.reduce((sum, h) => sum + h.price, 0) / sortedHomestays.length).toLocaleString()}` },
            { label: 'Top Rated', value: sortedHomestays.filter(h => h.rating >= 4.5).length },
            { label: 'Unique Hosts', value: new Set(sortedHomestays.map(h => h.host)).size }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center animate-fade-in-up border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default HomestayResults 