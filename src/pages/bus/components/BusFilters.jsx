import React from 'react'

function BusFilters({ filters, setFilters, sortBy, setSortBy }) {
  const handlePriceRangeChange = (e) => {
    const value = parseInt(e.target.value)
    setFilters(prev => ({
      ...prev,
      priceRange: [0, value]
    }))
  }

  const handleBusTypeToggle = (type) => {
    setFilters(prev => ({
      ...prev,
      busTypes: prev.busTypes.includes(type)
        ? prev.busTypes.filter(t => t !== type)
        : [...prev.busTypes, type]
    }))
  }

  const handleDepartureTimeChange = (time) => {
    setFilters(prev => ({
      ...prev,
      departureTime: time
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

        {/* Bus Types */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Bus Types</h4>
          <div className="space-y-2">
            {[
              { type: 'AC Sleeper', icon: 'bed' },
              { type: 'Non-AC Sleeper', icon: 'bed' },
              { type: 'AC Seater', icon: 'chair' },
              { type: 'Non-AC Seater', icon: 'chair' },
              { type: 'Volvo AC', icon: 'truck' },
              { type: 'Luxury Bus', icon: 'star' },
              { type: 'Express Bus', icon: 'bolt' },
              { type: 'Local Bus', icon: 'truck' }
            ].map(({ type, icon }) => (
              <label key={type} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.busTypes.includes(type)}
                  onChange={() => handleBusTypeToggle(type)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700 flex items-center">
                  <span className="mr-2 w-4 h-4">
                    {icon === 'bed' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    )}
                    {icon === 'chair' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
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
                    {icon === 'bolt' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                  </span>
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Departure Time */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Departure Time</h4>
          <div className="space-y-2">
            {[
              { value: 'all', label: 'All Times' },
              { value: '12 AM - 6 AM', label: '12 AM - 6 AM' },
              { value: '6 AM - 12 PM', label: '6 AM - 12 PM' },
              { value: '12 PM - 6 PM', label: '12 PM - 6 PM' },
              { value: '6 PM - 12 AM', label: '6 PM - 12 AM' }
            ].map(({ value, label }) => (
              <label key={value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="departureTime"
                  value={value}
                  checked={filters.departureTime === value}
                  onChange={() => handleDepartureTimeChange(value)}
                  className="border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Amenities</h4>
          <div className="space-y-2">
            {[
              { amenity: 'WiFi', icon: 'wifi' },
              { amenity: 'USB Charging', icon: 'plug' },
              { amenity: 'Water Bottle', icon: 'water' },
              { amenity: 'Blanket', icon: 'bed' },
              { amenity: 'Pillow', icon: 'bed' },
              { amenity: 'Snacks', icon: 'popcorn' },
              { amenity: 'AC', icon: 'snowflake' },
              { amenity: 'Entertainment', icon: 'tv' }
            ].map(({ amenity, icon }) => (
              <label key={amenity} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700 flex items-center">
                  <span className="mr-2 w-4 h-4">
                    {icon === 'wifi' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 20h8a4 4 0 004-4V6a4 4 0 00-4-4H8a4 4 0 00-4 4v10a4 4 0 004 4z" />
                      </svg>
                    )}
                    {icon === 'plug' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 13V3a1 1 0 00-1-1h-4a1 1 0 00-1 1v10" />
                      </svg>
                    )}
                    {icon === 'water' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 10V3a1 1 0 011-1h8a1 1 0 011 1v7" />
                      </svg>
                    )}
                    {icon === 'bed' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    )}
                    {icon === 'popcorn' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3a1 1 0 00-1-1H4a1 1 0 00-1 1v7a1 1 0 001 1h7a1 1 0 001-1zm0 0v7a1 1 0 001 1h7a1 1 0 001-1v-7a1 1 0 00-1-1h-7a1 1 0 00-1 1z" />
                      </svg>
                    )}
                    {icon === 'snowflake' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                    )}
                    {icon === 'tv' && (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 10h2a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7a2 2 0 012-2h2" />
                      </svg>
                    )}
                  </span>
                  {amenity}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Filters</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'On Time', icon: 'clock' },
              { label: 'Express', icon: 'bolt' },
              { label: 'Luxury', icon: 'star' },
              { label: 'Economy', icon: 'rupee' },
              { label: 'Overnight', icon: 'moon' },
              { label: 'Day Journey', icon: 'sun' }
            ].map(({ label, icon }) => (
              <button
                key={label}
                className="flex items-center justify-center px-3 py-2 text-xs bg-gray-100 hover:bg-blue-50 text-gray-700 rounded-lg transition-colors duration-200"
              >
                <span className="mr-1 w-4 h-4">
                  {icon === 'clock' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {icon === 'bolt' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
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
                  {icon === 'moon' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                  {icon === 'sun' && (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3V1m0 18a9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9 9 9 0 009 9z" />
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
            <option value="departure">Departure Time</option>
            <option value="arrival">Arrival Time</option>
            <option value="price">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration</option>
            <option value="rating">Rating</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => {
            setFilters({
              priceRange: [0, 5000],
              busTypes: [],
              departureTime: 'all',
              arrivalTime: 'all',
              amenities: []
            })
            setSortBy('departure')
          }}
          className="w-full px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  )
}

export default BusFilters 