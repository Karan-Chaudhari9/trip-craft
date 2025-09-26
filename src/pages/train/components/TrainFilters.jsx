import React from 'react'

function TrainFilters({ filters, setFilters, sortBy, setSortBy, showFilters, setShowFilters }) {
  const trainTypes = [
    { id: 'rajdhani', name: 'Rajdhani Express', count: 12 },
    { id: 'shatabdi', name: 'Shatabdi Express', count: 8 },
    { id: 'duronto', name: 'Duronto Express', count: 6 },
    { id: 'garib-rath', name: 'Garib Rath', count: 4 },
    { id: 'special', name: 'Special Trains', count: 15 },
    { id: 'passenger', name: 'Passenger Trains', count: 25 }
  ]

  const timeSlots = [
    { id: 'early-morning', name: 'Early Morning (12 AM - 6 AM)', count: 8 },
    { id: 'morning', name: 'Morning (6 AM - 12 PM)', count: 15 },
    { id: 'afternoon', name: 'Afternoon (12 PM - 6 PM)', count: 12 },
    { id: 'evening', name: 'Evening (6 PM - 12 AM)', count: 10 }
  ]

  const classes = [
    { id: '1a', name: '1A - First AC', count: 5 },
    { id: '2a', name: '2A - Second AC', count: 12 },
    { id: '3a', name: '3A - Third AC', count: 18 },
    { id: 'sl', name: 'SL - Sleeper', count: 22 },
    { id: 'cc', name: 'CC - Chair Car', count: 8 },
    { id: '2s', name: '2S - Second Sitting', count: 15 }
  ]

  const quotas = [
    { id: 'general', name: 'General Quota', count: 30 },
    { id: 'tatkal', name: 'Tatkal Quota', count: 25 },
    { id: 'ladies', name: 'Ladies Quota', count: 20 },
    { id: 'senior-citizen', name: 'Senior Citizen', count: 15 }
  ]

  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }))
  }

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 5000],
      trainTypes: [],
      departureTime: 'all',
      arrivalTime: 'all',
      quota: 'all'
    })
  }

  return (
    <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Clear All</span>
          </button>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">₹{filters.priceRange[0].toLocaleString()}</span>
              <span className="text-sm text-gray-600">₹{filters.priceRange[1].toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="0"
              max="5000"
              value={filters.priceRange[1]}
              onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>

        {/* Train Types */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Train Types</h4>
          <div className="space-y-2">
            {trainTypes.map((type) => (
              <label key={type.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.trainTypes.includes(type.id)}
                  onChange={() => handleFilterChange('trainTypes', type.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span className="text-sm text-gray-700">{type.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({type.count})</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Departure Time */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Departure Time</h4>
          <div className="space-y-2">
            {timeSlots.map((slot) => (
              <label key={slot.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="departureTime"
                  value={slot.id}
                  checked={filters.departureTime === slot.id}
                  onChange={(e) => setFilters(prev => ({ ...prev, departureTime: e.target.value }))}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span className="text-sm text-gray-700">{slot.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({slot.count})</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Classes */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Classes</h4>
          <div className="space-y-2">
            {classes.map((classType) => (
              <label key={classType.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.classes?.includes(classType.id)}
                  onChange={() => handleFilterChange('classes', classType.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span className="text-sm text-gray-700">{classType.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({classType.count})</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Quota */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Quota</h4>
          <div className="space-y-2">
            {quotas.map((quota) => (
              <label key={quota.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="quota"
                  value={quota.id}
                  checked={filters.quota === quota.id}
                  onChange={(e) => setFilters(prev => ({ ...prev, quota: e.target.value }))}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span className="text-sm text-gray-700">{quota.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({quota.count})</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Sort By</h4>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="departure">Departure Time</option>
            <option value="arrival">Arrival Time</option>
            <option value="duration">Duration</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Apply Filters Button */}
        <button
          onClick={() => setShowFilters(false)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span>Apply Filters</span>
        </button>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}

export default TrainFilters 