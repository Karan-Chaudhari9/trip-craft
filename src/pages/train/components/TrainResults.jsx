import React from 'react'
import TrainCard from './TrainCard'

function TrainResults({ trains, filters, sortBy, onSelectTrain, showFilters, setShowFilters }) {
  const formatPrice = (price) => {
    return `₹${price.toLocaleString()}`
  }

  // Filter trains based on applied filters
  const filteredTrains = trains.filter(train => {
    // Price filter
    if (train.price < filters.priceRange[0] || train.price > filters.priceRange[1]) {
      return false
    }

    // Train type filter
    if (filters.trainTypes.length > 0 && !filters.trainTypes.includes(train.trainType.toLowerCase())) {
      return false
    }

    // Class filter
    if (filters.classes && filters.classes.length > 0) {
      const hasMatchingClass = train.availableClasses.some(classType => 
        filters.classes.includes(classType.toLowerCase())
      )
      if (!hasMatchingClass) return false
    }

    return true
  })

  // Sort trains based on selected sort option
  const sortedTrains = [...filteredTrains].sort((a, b) => {
    switch (sortBy) {
      case 'departure':
        return a.departure.localeCompare(b.departure)
      case 'arrival':
        return a.arrival.localeCompare(b.arrival)
      case 'duration':
        return a.duration.localeCompare(b.duration)
      case 'price':
        return a.price - b.price
      case 'rating':
        return b.reviewScore - a.reviewScore
      default:
        return 0
    }
  })

  const priceStats = {
    minPrice: Math.min(...trains.map(t => t.price)),
    maxPrice: Math.max(...trains.map(t => t.price)),
    avgPrice: Math.round(trains.reduce((sum, t) => sum + t.price, 0) / trains.length)
  }

  return (
    <div className="flex-1">
      {/* Header with Results Summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Found <span className="font-semibold text-blue-600">{sortedTrains.length}</span> trains
              </h2>
              <p className="text-sm text-gray-600">
                {trains.length > 0 && (
                  <>
                    Price range: {formatPrice(priceStats.minPrice)} - {formatPrice(priceStats.maxPrice)}
                  </>
                )}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>Filters</span>
            </button>

            {/* View Toggle */}
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
              <button className="p-2 rounded text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button className="p-2 rounded bg-white text-blue-600 shadow-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {sortedTrains.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 5.75a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No trains found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters or search criteria to find available trains.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedTrains.map((train) => (
            <TrainCard
              key={train.id}
              train={train}
              onSelect={onSelectTrain}
            />
          ))}
        </div>
      )}

      {/* Load More */}
      {sortedTrains.length > 0 && (
        <div className="mt-8 text-center">
          <button className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:bg-blue-50">
            Load More Trains
          </button>
        </div>
      )}
    </div>
  )
}

export default TrainResults 