import React from 'react'

function CabFilters({ filters, setFilters, sortBy, setSortBy }) {
  const handlePriceRangeChange = (e) => {
    const value = parseInt(e.target.value)
    setFilters(prev => ({
      ...prev,
      priceRange: [0, value]
    }))
  }

  const handleCabTypeToggle = (type) => {
    setFilters(prev => ({
      ...prev,
      cabTypes: prev.cabTypes.includes(type)
        ? prev.cabTypes.filter(t => t !== type)
        : [...prev.cabTypes, type]
    }))
  }

  const handleRatingChange = (rating) => {
    setFilters(prev => ({
      ...prev,
      rating: rating
    }))
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Filters</h3>
      
      <div className="space-y-6">
        {/* Price Range */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Price Range</h4>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="5000"
              value={filters.priceRange[1]}
              onChange={handlePriceRangeChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>₹0</span>
              <span>₹{filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Cab Types */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Cab Types</h4>
          <div className="space-y-2">
            {[
              { type: 'Hatchback', icon: 'car' },
              { type: 'Sedan', icon: 'car' },
              { type: 'SUV', icon: 'truck' },
              { type: 'Luxury', icon: 'star' },
              { type: 'Premium', icon: 'star' },
              { type: 'Economy', icon: 'rupee' },
              { type: 'Auto', icon: 'truck' },
              { type: 'Bike', icon: 'truck' }
            ].map(({ type, icon }) => (
              <label key={type} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.cabTypes.includes(type)}
                  onChange={() => handleCabTypeToggle(type)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700 flex items-center">
                  <span className="mr-2 w-4 h-4">
                    {icon === 'car' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-6a2 2 0 00-2-2H10a2 2 0 00-2 2v6a2 2 0 002 2z" />
                      </svg>
                    )}
                    {icon === 'truck' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-6a2 2 0 00-2-2H10a2 2 0 00-2 2v6a2 2 0 002 2z" />
                      </svg>
                    )}
                    {icon === 'star' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    )}
                    {icon === 'rupee' && (
                      <span className="text-sm font-bold text-gray-700">₹</span>
                    )}
                  </span>
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Driver Rating</h4>
          <div className="space-y-2">
            {[
              { value: 'all', label: 'All Ratings' },
              { value: '4.5', label: '4.5+ Stars' },
              { value: '4.0', label: '4.0+ Stars' },
              { value: '3.5', label: '3.5+ Stars' }
            ].map(({ value, label }) => (
              <label key={value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  checked={filters.rating === value}
                  onChange={() => handleRatingChange(value)}
                  className="border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Filters</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'AC', icon: 'snowflake' },
              { label: 'GPS', icon: 'map-pin' },
              { label: 'Card Payment', icon: 'credit-card' },
              { label: 'Professional', icon: 'user' },
              { label: 'Premium', icon: 'star' },
              { label: 'Economy', icon: 'rupee' }
            ].map(({ label, icon }) => (
              <button
                key={label}
                className="flex items-center justify-center px-3 py-2 text-xs bg-gray-100 hover:bg-blue-50 text-gray-700 rounded-lg transition-colors duration-200"
              >
                <span className="mr-1 w-4 h-4">
                  {icon === 'snowflake' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                  {icon === 'map-pin' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                  {icon === 'credit-card' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  )}
                  {icon === 'user' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                  {icon === 'star' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  )}
                  {icon === 'rupee' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-3v6m6-13a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Sort By</h4>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="price">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
            <option value="time">Arrival Time</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => {
            setFilters({
              priceRange: [0, 5000],
              cabTypes: [],
              rating: 'all'
            })
            setSortBy('price')
          }}
          className="w-full px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  )
}

export default CabFilters 