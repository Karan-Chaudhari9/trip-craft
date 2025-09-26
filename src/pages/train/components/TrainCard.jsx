import React from 'react'

function TrainCard({ train, onSelect }) {
  const formatPrice = (price) => {
    return `₹${price.toLocaleString()}`
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Time':
        return 'text-green-600'
      case 'Delayed':
        return 'text-red-600'
      case 'Cancelled':
        return 'text-red-800'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1">
      {/* Train Image */}
      <div className="relative overflow-hidden">
        <img
          src={train.image}
          alt={train.name}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <div className="bg-white/90 backdrop-blur-sm text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
            {train.trainType}
          </div>
          <div className={`bg-green-600 text-white text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(train.status)}`}>
            {train.status}
          </div>
        </div>

        {/* Platform Info */}
        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          Platform {train.platform}
        </div>

        {/* Price Tag */}
        <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 shadow-lg">
          <div className="text-sm font-bold text-blue-600">{formatPrice(train.price)}</div>
          <div className="text-xs text-gray-500">starting from</div>
        </div>
      </div>

      {/* Train Info */}
      <div className="p-4">
        {/* Train Name and Number */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-200">
            {train.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>#{train.number}</span>
          </div>
        </div>

        {/* Route and Timing */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="text-gray-900 font-medium">{train.from}</div>
            <div className="text-gray-500">{train.duration}</div>
            <div className="text-gray-900 font-medium">{train.to}</div>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>{train.departure}</span>
            <div className="flex-1 mx-2 border-t border-gray-300"></div>
            <span>{train.arrival}</span>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {renderStars(train.reviewScore)}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-blue-600">{train.reviewScore}</span>
              <span className="text-gray-500"> ({train.reviews} reviews)</span>
            </div>
          </div>
          <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
            Excellent
          </div>
        </div>

        {/* Available Classes */}
        <div className="mb-3">
          <div className="text-xs text-gray-500 mb-2">Available Classes</div>
          <div className="flex flex-wrap gap-1">
            {train.availableClasses.map((classType, index) => (
              <span key={index} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                {classType}
              </span>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="space-y-2 mb-4">
          {train.amenities.slice(0, 2).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">{amenity}</span>
            </div>
          ))}
          {train.amenities.length > 2 && (
            <div className="text-xs text-gray-500">
              +{train.amenities.length - 2} more amenities
            </div>
          )}
        </div>

        {/* Running Days */}
        <div className="mb-3">
          <div className="text-xs text-gray-500 mb-1">Running Days</div>
          <div className="flex space-x-1">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <div
                key={index}
                className={`w-6 h-6 rounded-full text-xs flex items-center justify-center ${
                  train.runningDays.includes(day) || train.runningDays.includes('Daily')
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-gray-100 pt-3 mb-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Starting from</span>
              {train.originalPrice > train.price && (
                <div className="text-xs text-gray-500 line-through">₹{train.originalPrice.toLocaleString()}</div>
              )}
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-blue-600">{formatPrice(train.price)}</div>
              {train.discount > 0 && (
                <div className="text-xs text-green-600 font-medium">{train.discount}% off</div>
              )}
            </div>
          </div>
        </div>

        {/* Quota Info */}
        <div className="mb-3">
          <div className="flex items-center space-x-2 text-sm">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-700">{train.quota} Quota</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onSelect(train)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2.5 px-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          View Details & Book
        </button>
      </div>
    </div>
  )
}

export default TrainCard 