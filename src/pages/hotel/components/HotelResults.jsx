import React from 'react'
import HotelCard from './HotelCard'

function HotelResults({ hotels, filters, sortBy, onSelectHotel, viewMode }) {
  // Filter hotels based on current filters
  const filteredHotels = hotels.filter(hotel => {
    // Price range filter
    if (hotel.price < filters.priceRange[0] || hotel.price > filters.priceRange[1]) {
      return false
    }

    // Star rating filter
    if (filters.starRating.length > 0 && !filters.starRating.includes(hotel.rating)) {
      return false
    }

    // Property type filter
    if (filters.propertyType !== 'all' && hotel.propertyType.toLowerCase() !== filters.propertyType) {
      return false
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity => 
        hotel.amenities.includes(amenity)
      )
      if (!hasAllAmenities) {
        return false
      }
    }

    // Distance filter
    if (filters.distance !== 'all') {
      const distance = parseFloat(hotel.distance.split(' ')[0])
      switch (filters.distance) {
        case '0-2':
          if (distance > 2) return false
          break
        case '2-5':
          if (distance < 2 || distance > 5) return false
          break
        case '5+':
          if (distance < 5) return false
          break
        default:
          break
      }
    }

    return true
  })

  // Sort hotels based on current sort
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.reviews - a.reviews
      case 'price':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'distance':
        const distanceA = parseFloat(a.distance.split(' ')[0])
        const distanceB = parseFloat(b.distance.split(' ')[0])
        return distanceA - distanceB
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const handleHotelSelect = (hotel) => {
    onSelectHotel(hotel)
  }

  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {sortedHotels.length} Properties in Goa
            </h2>
            <p className="text-gray-600">
              Showing Properties in Goa
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span>Explore Travel Tips</span>
            </button>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-6 mt-6 pt-6 border-t border-gray-200">
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <div className="flex space-x-4">
            {[
              { key: 'popular', label: 'Popular' },
              { key: 'rating', label: 'User Rating (Highest First)' },
              { key: 'price-desc', label: 'Price (Highest First)' },
              { key: 'price', label: 'Price (Lowest First)' }
            ].map((option) => (
              <button
                key={option.key}
                className={`text-sm font-medium transition-all duration-200 ${
                  sortBy === option.key
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      {sortedHotels.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sortedHotels.map((hotel, index) => (
            <div
              key={hotel.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <HotelCard
                hotel={hotel}
                onSelect={handleHotelSelect}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">No Hotels Found</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            We couldn't find any hotels matching your criteria. Try adjusting your filters or search for a different location.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200">
              Modify Search
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:bg-gray-50">
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Load More Button */}
      {sortedHotels.length > 0 && (
        <div className="text-center mt-10">
          <button className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:bg-blue-50">
            Load More Hotels
          </button>
        </div>
      )}

      {/* Quick Stats */}
      {sortedHotels.length > 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Lowest Price', value: `₹${Math.min(...sortedHotels.map(h => h.price)).toLocaleString()}` },
            { label: 'Average Price', value: `₹${Math.round(sortedHotels.reduce((sum, h) => sum + h.price, 0) / sortedHotels.length).toLocaleString()}` },
            { label: '5-Star Hotels', value: sortedHotels.filter(h => h.rating === 5).length },
            { label: 'Luxury Hotels', value: sortedHotels.filter(h => h.propertyType === 'Luxury').length }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center animate-fade-in-up border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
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

export default HotelResults 