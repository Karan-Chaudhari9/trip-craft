import React, { useState } from 'react'

function HomestayFilters({ filters, setFilters, sortBy, setSortBy, showFilters, setShowFilters }) {
  const [expandedSection, setExpandedSection] = useState('price')

  const amenities = [
    'WiFi', 'Kitchen', 'Pool', 'Garden', 'Mountain View', 'Beach Access',
    'Traditional Food', 'Fireplace', 'Parking', 'Air Conditioning',
    'Room Service', 'Laundry', 'Pet Friendly', 'Local Tours'
  ]

  const propertyTypes = [
    'All Types', 'Villa', 'Cottage', 'Heritage', 'Farmhouse', 'Treehouse', 'Apartment'
  ]

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePriceChange = (type, value) => {
    setFilters(prev => ({
      ...prev,
      priceRange: type === 'min' 
        ? [parseInt(value), prev.priceRange[1]]
        : [prev.priceRange[0], parseInt(value)]
    }))
  }

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="lg:w-80">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-300"
        >
          <span className="font-semibold text-gray-900">Filters & Sort</span>
          <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Filters Panel */}
      <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 space-y-6">
          {/* Sort By */}
          <div className="border-b border-gray-100 pb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Sort By</h3>
            <div className="space-y-3">
              {[
                { value: 'price', label: 'Price: Low to High', icon: (
                  <span className="text-sm font-bold text-orange-500">₹</span>
                ) },
                { value: 'price-desc', label: 'Price: High to Low', icon: (
                  <span className="text-sm font-bold text-orange-500">₹</span>
                ) },
                { value: 'rating', label: 'Rating: High to Low', icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ) },
                { value: 'name', label: 'Name: A to Z', icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                ) }
              ].map((option) => (
                <label key={option.value} className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="sortBy"
                    value={option.value}
                    checked={sortBy === option.value}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                  />
                  <span className="text-orange-500">{option.icon}</span>
                  <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('price')}
            >
              <h3 className="text-lg font-bold text-gray-900">Price Range</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'price' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'price' && (
              <div className="mt-4 space-y-4 animate-fade-in-up">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">₹{filters.priceRange[0].toLocaleString()}</span>
                  <span className="text-sm text-gray-600">₹{filters.priceRange[1].toLocaleString()}</span>
                </div>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="500"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('rating')}
            >
              <h3 className="text-lg font-bold text-gray-900">Rating</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'rating' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'rating' && (
              <div className="mt-4 space-y-3 animate-fade-in-up">
                {[
                  { value: 'all', label: 'All Ratings', icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ) },
                  { value: '4.5', label: '4.5+ Stars', icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ) },
                  { value: '4.0', label: '4.0+ Stars', icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ) },
                  { value: '3.5', label: '3.5+ Stars', icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ) }
                ].map((option) => (
                  <label key={option.value} className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="rating"
                      value={option.value}
                      checked={filters.rating === option.value}
                      onChange={(e) => handleFilterChange('rating', e.target.value)}
                      className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-orange-500">{option.icon}</span>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Property Type */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('property')}
            >
              <h3 className="text-lg font-bold text-gray-900">Property Type</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'property' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'property' && (
              <div className="mt-4 space-y-3 animate-fade-in-up">
                {propertyTypes.map((type) => (
                  <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filters.propertyTypes.includes(type)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('propertyTypes', [...filters.propertyTypes, type])
                        } else {
                          handleFilterChange('propertyTypes', filters.propertyTypes.filter(t => t !== type))
                        }
                      }}
                      className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <span className="text-orange-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </span>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Amenities */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('amenities')}
            >
              <h3 className="text-lg font-bold text-gray-900">Amenities</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'amenities' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'amenities' && (
              <div className="mt-4 space-y-3 animate-fade-in-up">
                {amenities.map((amenity) => (
                  <label key={amenity} className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filters.amenities.includes(amenity)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('amenities', [...filters.amenities, amenity])
                        } else {
                          handleFilterChange('amenities', filters.amenities.filter(a => a !== amenity))
                        }
                      }}
                      className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <span className="text-orange-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                      {amenity}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          <div className="pt-4">
            <button
              onClick={() => {
                setFilters({
                  priceRange: [0, 15000],
                  propertyTypes: [],
                  amenities: [],
                  rating: 'all'
                })
                setSortBy('price')
              }}
              className="w-full bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background:rgb(37, 23, 190);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background:rgb(37, 23, 190);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  )
}

export default HomestayFilters 