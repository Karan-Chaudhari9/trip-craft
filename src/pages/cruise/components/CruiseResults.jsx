import React, { useState, useEffect } from 'react'
import CruiseFilters from './CruiseFilters'

function CruiseResults({ cruises, searchData, onCruiseSelect, formatPrice }) {
  const [filteredCruises, setFilteredCruises] = useState(cruises)
  const [sortBy, setSortBy] = useState('price')
  const [priceRange, setPriceRange] = useState([0, 300000])
  const [selectedCruiseLines, setSelectedCruiseLines] = useState([])
  const [selectedDurations, setSelectedDurations] = useState([])
  const [viewMode, setViewMode] = useState('grid')

  const cruiseLines = [...new Set(cruises.map(cruise => cruise.cruiseLine))]
  const durations = [...new Set(cruises.map(cruise => cruise.duration))]

  useEffect(() => {
    let filtered = cruises.filter(cruise => {
      // Price filter
      const minPrice = Math.min(...Object.values(cruise.price))
      if (minPrice < priceRange[0] || minPrice > priceRange[1]) return false

      // Cruise line filter
      if (selectedCruiseLines.length > 0 && !selectedCruiseLines.includes(cruise.cruiseLine)) return false

      // Duration filter
      if (selectedDurations.length > 0 && !selectedDurations.includes(cruise.duration)) return false

      return true
    })

    // Sort filtered results
    filtered.sort((a, b) => {
      const aMinPrice = Math.min(...Object.values(a.price))
      const bMinPrice = Math.min(...Object.values(b.price))
      
      switch (sortBy) {
        case 'price':
          return aMinPrice - bMinPrice
        case 'price-desc':
          return bMinPrice - aMinPrice
        case 'rating':
          return b.rating - a.rating
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration)
        default:
          return 0
      }
    })

    setFilteredCruises(filtered)
  }, [cruises, sortBy, priceRange, selectedCruiseLines, selectedDurations])

  const handleCruiseLineToggle = (line) => {
    setSelectedCruiseLines(prev => 
      prev.includes(line) 
        ? prev.filter(l => l !== line)
        : [...prev, line]
    )
  }

  const handleDurationToggle = (duration) => {
    setSelectedDurations(prev => 
      prev.includes(duration) 
        ? prev.filter(d => d !== duration)
        : [...prev, duration]
    )
  }

  const clearFilters = () => {
    setPriceRange([0, 300000])
    setSelectedCruiseLines([])
    setSelectedDurations([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {filteredCruises.length} Cruises Found
              </h1>
              <p className="text-gray-600 mt-1">
                {searchData.destination && `${searchData.destination} • `}
                {searchData.cruiseLine && `${searchData.cruiseLine} • `}
                {searchData.departurePort && `${searchData.departurePort}`}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </button>
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="price">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="duration">Duration</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <CruiseFilters
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              cruiseLines={cruiseLines}
              selectedCruiseLines={selectedCruiseLines}
              onCruiseLineToggle={handleCruiseLineToggle}
              durations={durations}
              selectedDurations={selectedDurations}
              onDurationToggle={handleDurationToggle}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Results */}
          <div className="flex-1">
            {filteredCruises.length > 0 ? (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}>
                {filteredCruises.map((cruise) => (
                  <CruiseCard
                    key={cruise.id}
                    cruise={cruise}
                    onSelect={onCruiseSelect}
                    formatPrice={formatPrice}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No cruises found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search criteria or filters</p>
                <button
                  onClick={clearFilters}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function CruiseCard({ cruise, onSelect, formatPrice, viewMode }) {
  const minPrice = Math.min(...Object.values(cruise.price))
  const maxPrice = Math.max(...Object.values(cruise.price))

  return (
    <div className={`bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 overflow-hidden ${viewMode === 'list' ? 'flex' : ''}`}>
      {/* Image */}
      <div className={`relative ${viewMode === 'list' ? 'w-80 h-48' : 'h-48'}`}>
        <img
          src={cruise.shipImage}
          alt={cruise.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white px-2 py-1 rounded-lg text-xs font-medium">
            {cruise.cruiseLine}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <div className="flex items-center bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-gray-900 ml-1">{cruise.rating}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{cruise.name}</h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <span>📍 {cruise.destination}</span>
              <span>🚢 {cruise.departurePort} → {cruise.arrivalPort}</span>
              <span>⏱️ {cruise.duration}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{cruise.reviews} reviews</span>
              <span>•</span>
              <span>{cruise.sailingDates.length} sailing dates</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">{formatPrice(minPrice)}</p>
            <p className="text-sm text-gray-500">from per person</p>
            {minPrice !== maxPrice && (
              <p className="text-xs text-gray-400">up to {formatPrice(maxPrice)}</p>
            )}
          </div>
        </div>

        {/* Cabin Types */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {Object.entries(cruise.price).slice(0, 4).map(([type, price]) => (
            <div key={type} className="bg-gray-50 rounded-lg p-2">
              <p className="text-xs text-gray-600 capitalize">{type}</p>
              <p className="text-sm font-semibold text-gray-900">{formatPrice(price)}</p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={() => onSelect(cruise)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
        >
          View Details
        </button>
      </div>
    </div>
  )
}

export default CruiseResults 