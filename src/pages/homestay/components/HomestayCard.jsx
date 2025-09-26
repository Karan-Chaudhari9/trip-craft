import React from 'react'

function HomestayCard({ homestay, onSelect }) {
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

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1">
      {/* Homestay Image */}
      <div className="relative overflow-hidden">
        <img
          src={homestay.image}
          alt={homestay.name}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <div className="bg-white/90 backdrop-blur-sm text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
            {homestay.propertyType}
          </div>
          {homestay.instantBook && (
            <div className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              Instant Book
            </div>
          )}
        </div>

        {/* Photo Count */}
        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          5 PHOTOS →
        </div>

        {/* Price Tag */}
        <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 shadow-lg">
          <div className="text-sm font-bold text-blue-600">{formatPrice(homestay.price)}</div>
          <div className="text-xs text-gray-500">per night</div>
        </div>
      </div>

      {/* Homestay Info */}
      <div className="p-4">
        {/* Homestay Name and Location */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-200">
            {homestay.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>{homestay.location}</span>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {renderStars(homestay.rating)}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-blue-600">{homestay.rating}</span>
              <span className="text-gray-500"> ({homestay.rating} reviews)</span>
            </div>
          </div>
          <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
            Excellent
          </div>
        </div>

        {/* Host Info */}
        <div className="flex items-center space-x-2 text-sm mb-3">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-gray-700">Hosted by {homestay.host}</span>
        </div>

        {/* Description */}
        <div className="mb-3">
          <p className="text-sm text-gray-600 line-clamp-2">{homestay.description}</p>
        </div>

        {/* Amenities */}
        <div className="space-y-2 mb-4">
          {homestay.amenities.slice(0, 2).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">{amenity}</span>
            </div>
          ))}
          {homestay.amenities.length > 2 && (
            <div className="text-xs text-gray-500">
              +{homestay.amenities.length - 2} more amenities
            </div>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-gray-100 pt-3 mb-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Total for 1 night</span>
              <div className="text-xs text-gray-500">+ ₹180 taxes & fees</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-blue-600">{formatPrice(homestay.price + 180)}</div>
              <div className="text-xs text-gray-500">incl. taxes</div>
            </div>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="mb-3">
          <div className="flex items-center space-x-2 text-sm">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-green-600 font-medium">{homestay.cancellation}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onSelect(homestay)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2.5 px-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          View Details & Book
        </button>
      </div>
    </div>
  )
}

export default HomestayCard 