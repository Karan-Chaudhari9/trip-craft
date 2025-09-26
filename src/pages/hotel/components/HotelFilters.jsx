import React from 'react'

function HotelFilters({ filters, setFilters, sortBy, setSortBy, showFilters, setShowFilters, viewMode, setViewMode }) {
  const handlePriceRangeChange = (min, max) => {
    setFilters(prev => ({
      ...prev,
      priceRange: [min, max]
    }))
  }

  const handleStarRatingToggle = (rating) => {
    setFilters(prev => ({
      ...prev,
      starRating: prev.starRating.includes(rating)
        ? prev.starRating.filter(r => r !== rating)
        : [...prev.starRating, rating]
    }))
  }

  const handleAmenityToggle = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const handlePropertyTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      propertyType: type
    }))
  }

  const handleDistanceChange = (distance) => {
    setFilters(prev => ({
      ...prev,
      distance
    }))
  }

  const handleQuickFilterToggle = (filter) => {
    setFilters(prev => ({
      ...prev,
      quickFilters: prev.quickFilters.includes(filter)
        ? prev.quickFilters.filter(f => f !== filter)
        : [...prev.quickFilters, filter]
    }))
  }

  const clearAllFilters = () => {
    setFilters({
      priceRange: [0, 50000],
      starRating: [],
      amenities: [],
      propertyType: 'all',
      distance: 'all',
      suggestedForYou: [],
      quickFilters: []
    })
  }

  return (
    <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <button
            onClick={clearAllFilters}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span>Clear All</span>
          </button>
        </div>

        {/* Map Section */}
        <div className="mb-6">
          <div className="h-32 bg-gray-200 rounded-lg mb-3"></div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>EXPLORE ON MAP</span>
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for locality / hotel name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Suggested For You */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Suggested For You</h4>
          <div className="space-y-2">
            {[
              { label: 'Last Minute Deals', count: null },
              { label: '5 Star', count: 191 },
              { label: 'North Goa', count: null },
              { label: 'Resorts', count: 347 },
              { label: 'Unmarried Couples Allowed', count: 2616 }
            ].map((item, index) => (
              <label key={index} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{item.label}</span>
                {item.count && (
                  <span className="text-xs text-gray-500">({item.count})</span>
                )}
              </label>
            ))}
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Show 7 more
            </button>
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Price per night</h4>
          <div className="space-y-2">
            {[
              { range: '₹0 - ₹2000', count: 872 },
              { range: '₹2000 - ₹4000', count: 769 },
              { range: '₹4000 - ₹6000', count: 296 },
              { range: '₹6000 - ₹9000', count: 205 },
              { range: '₹9000 - ₹12000', count: 99 },
              { range: '₹12000 - ₹15000', count: 105 },
              { range: '₹15000 - ₹30000', count: 210 },
              { range: '₹30000+', count: 116 }
            ].map((item, index) => (
              <label key={index} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{item.range}</span>
                <span className="text-xs text-gray-500">({item.count})</span>
              </label>
            ))}
          </div>
        </div>

        {/* Star Rating */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Star Rating</h4>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.starRating.includes(stars)}
                  onChange={() => handleStarRatingToggle(stars)}
                  className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-3 h-3 ${i < stars ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-700">{stars} Star</span>
              </label>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Property Type</h4>
          <div className="space-y-2">
            {['all', 'hotel', 'resort', 'apartment', 'villa', 'guesthouse'].map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="propertyType"
                  checked={filters.propertyType === type}
                  onChange={() => handlePropertyTypeChange(type)}
                  className="text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 capitalize">{type === 'all' ? 'All Types' : type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Distance */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Distance from City Center</h4>
          <div className="space-y-2">
            {[
              { value: 'all', label: 'Any Distance' },
              { value: '0-2', label: '0-2 km' },
              { value: '2-5', label: '2-5 km' },
              { value: '5+', label: '5+ km' }
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="distance"
                  checked={filters.distance === option.value}
                  onChange={() => handleDistanceChange(option.value)}
                  className="text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Amenities</h4>
          <div className="space-y-2">
            {[
              'WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Bar', 
              'Parking', 'Room Service', 'Air Conditioning', 'Free Breakfast'
            ].map((amenity) => (
              <label key={amenity} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{amenity}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Filters</h4>
          <div className="space-y-2">
            {[
              'Free Cancellation', 'Breakfast Included', 'Couple Friendly',
              'Pet Friendly', 'Airport Shuttle', 'Business Center'
            ].map((filter) => (
              <label key={filter} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.quickFilters.includes(filter)}
                  onChange={() => handleQuickFilterToggle(filter)}
                  className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{filter}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Your Budget */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Budget</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Price Range</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="0"
                  max="50000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(parseInt(e.target.value), filters.priceRange[1])}
                  className="flex-1"
                />
                <input
                  type="range"
                  min="0"
                  max="50000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(filters.priceRange[0], parseInt(e.target.value))}
                  className="flex-1"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹{filters.priceRange[0].toLocaleString()}</span>
                <span>₹{filters.priceRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelFilters 