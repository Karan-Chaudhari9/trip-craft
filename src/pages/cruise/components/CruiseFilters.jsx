import React from 'react'

function CruiseFilters({
  priceRange,
  onPriceRangeChange,
  cruiseLines,
  selectedCruiseLines,
  onCruiseLineToggle,
  durations,
  selectedDurations,
  onDurationToggle,
  onClearFilters
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        <button
          onClick={onClearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
        >
          Clear All
        </button>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Price Range</h3>
        <div className="space-y-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>₹{priceRange[0].toLocaleString()}</span>
            <span>₹{priceRange[1].toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="0"
            max="300000"
            step="5000"
            value={priceRange[1]}
            onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>₹0</span>
            <span>₹300,000</span>
          </div>
        </div>
      </div>

      {/* Cruise Lines */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Cruise Lines</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {cruiseLines.map((line) => (
            <label key={line} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCruiseLines.includes(line)}
                onChange={() => onCruiseLineToggle(line)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{line}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Duration</h3>
        <div className="space-y-2">
          {durations.map((duration) => (
            <label key={duration} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedDurations.includes(duration)}
                onChange={() => onDurationToggle(duration)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{duration}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Filters */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Quick Filters</h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200">
            All Inclusive
          </button>
          <button className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200">
            Family Friendly
          </button>
          <button className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200">
            Adults Only
          </button>
          <button className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200">
            Luxury
          </button>
        </div>
      </div>

      {/* Active Filters Summary */}
      {(selectedCruiseLines.length > 0 || selectedDurations.length > 0) && (
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Active Filters</h4>
          <div className="space-y-2">
            {selectedCruiseLines.map((line) => (
              <div key={line} className="flex items-center justify-between bg-blue-50 rounded-lg px-3 py-2">
                <span className="text-sm text-blue-800">{line}</span>
                <button
                  onClick={() => onCruiseLineToggle(line)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
            {selectedDurations.map((duration) => (
              <div key={duration} className="flex items-center justify-between bg-blue-50 rounded-lg px-3 py-2">
                <span className="text-sm text-blue-800">{duration}</span>
                <button
                  onClick={() => onDurationToggle(duration)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CruiseFilters 