import React, { useState } from 'react'

function FlightFilters({ filters, setFilters, sortBy, setSortBy, showFilters, setShowFilters }) {
  const [expandedSection, setExpandedSection] = useState('price')

  const airlines = [
    'IndiGo', 'Air India', 'Vistara', 'SpiceJet', 'GoAir', 'AirAsia India'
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
                  <span className="text-sm font-bold text-blue-500">₹</span>
                ) },
                { value: 'price-desc', label: 'Price: High to Low', icon: (
                  <span className="text-sm font-bold text-blue-500">₹</span>
                ) },
                { value: 'duration', label: 'Duration: Shortest', icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) },
                { value: 'departure', label: 'Departure: Early', icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                    className="w-4 h-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-blue-500">{option.icon}</span>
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
              <div className="mt-4 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Min Price</span>
                    <span className="font-medium">₹{filters.priceRange[0].toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    step="500"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Max Price</span>
                    <span className="font-medium">₹{filters.priceRange[1].toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    step="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Airlines */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('airlines')}
            >
              <h3 className="text-lg font-bold text-gray-900">Airlines</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'airlines' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'airlines' && (
              <div className="mt-4 space-y-3">
                {airlines.map((airline) => (
                  <label key={airline} className="flex items-center group cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.airlines.includes(airline)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('airlines', [...filters.airlines, airline])
                        } else {
                          handleFilterChange('airlines', filters.airlines.filter(a => a !== airline))
                        }
                      }}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">{airline}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Stops */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('stops')}
            >
              <h3 className="text-lg font-bold text-gray-900">Stops</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'stops' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'stops' && (
              <div className="mt-4 space-y-3">
                {[
                  { value: 'all', label: 'All flights' },
                  { value: 'direct', label: 'Direct flights only' },
                  { value: '1-stop', label: '1 stop' },
                  { value: '2+stops', label: '2+ stops' }
                ].map((option) => (
                  <label key={option.value} className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="stops"
                      value={option.value}
                      checked={filters.stops === option.value}
                      onChange={(e) => handleFilterChange('stops', e.target.value)}
                      className="border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">{option.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Departure Time */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('departure')}
            >
              <h3 className="text-lg font-bold text-gray-900">Departure Time</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'departure' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'departure' && (
              <div className="mt-4 space-y-3">
                {[
                  { value: 'all', label: 'Any time' },
                  { value: 'early', label: 'Early morning (6 AM - 9 AM)' },
                  { value: 'morning', label: 'Morning (9 AM - 12 PM)' },
                  { value: 'afternoon', label: 'Afternoon (12 PM - 6 PM)' },
                  { value: 'evening', label: 'Evening (6 PM - 9 PM)' },
                  { value: 'night', label: 'Night (9 PM - 6 AM)' }
                ].map((option) => (
                  <label key={option.value} className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="departureTime"
                      value={option.value}
                      checked={filters.departureTime === option.value}
                      onChange={(e) => handleFilterChange('departureTime', e.target.value)}
                      className="border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">{option.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Arrival Time */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('arrival')}
            >
              <h3 className="text-lg font-bold text-gray-900">Arrival Time</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'arrival' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'arrival' && (
              <div className="mt-4 space-y-3">
                {[
                  { value: 'all', label: 'Any time' },
                  { value: 'early', label: 'Early morning (6 AM - 9 AM)' },
                  { value: 'morning', label: 'Morning (9 AM - 12 PM)' },
                  { value: 'afternoon', label: 'Afternoon (12 PM - 6 PM)' },
                  { value: 'evening', label: 'Evening (6 PM - 9 PM)' },
                  { value: 'night', label: 'Night (9 PM - 6 AM)' }
                ].map((option) => (
                  <label key={option.value} className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="arrivalTime"
                      value={option.value}
                      checked={filters.arrivalTime === option.value}
                      onChange={(e) => handleFilterChange('arrivalTime', e.target.value)}
                      className="border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">{option.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Additional Filters */}
          <div className="border-b border-gray-100 pb-6">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection('additional')}
            >
              <h3 className="text-lg font-bold text-gray-900">Additional Filters</h3>
              <svg className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${expandedSection === 'additional' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {expandedSection === 'additional' && (
              <div className="mt-4 space-y-3">
                <label className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.refundable}
                    onChange={(e) => handleFilterChange('refundable', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">Refundable tickets only</span>
                </label>
                <label className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.directFlights}
                    onChange={(e) => handleFilterChange('directFlights', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">Direct flights only</span>
                </label>
                <label className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.mealIncluded}
                    onChange={(e) => handleFilterChange('mealIncluded', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">Meal included</span>
                </label>
                <label className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.wifiAvailable}
                    onChange={(e) => handleFilterChange('wifiAvailable', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">WiFi available</span>
                </label>
              </div>
            )}
          </div>

          {/* Reset Filters */}
          <div className="pt-4">
            <button
              onClick={() => {
                setFilters({
                  priceRange: [0, 50000],
                  airlines: [],
                  stops: 'all',
                  departureTime: 'all',
                  arrivalTime: 'all',
                  refundable: false,
                  directFlights: false,
                  mealIncluded: false,
                  wifiAvailable: false
                })
                setSortBy('price')
              }}
              className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium transition-all duration-300 hover:bg-gray-50"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightFilters 