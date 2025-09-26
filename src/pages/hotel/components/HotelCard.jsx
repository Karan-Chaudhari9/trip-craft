import React from 'react'

function HotelCard({ hotel, onSelect }) {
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
      {/* Hotel Image */}
      <div className="relative overflow-hidden">
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {hotel.sponsored && (
            <div className="bg-black/70 text-white text-xs px-3 py-1.5 rounded-full font-medium backdrop-blur-sm">
              SPONSORED
            </div>
          )}
          {hotel.lastMinuteDeal && (
            <div className="bg-green-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
              Last Minute Deal
            </div>
          )}
        </div>

        {/* Photo Count */}
        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
          {hotel.images.length} PHOTOS →
        </div>

        {/* Price Tag */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg">
          <div className="text-lg font-bold text-blue-600">{formatPrice(hotel.price)}</div>
          <div className="text-xs text-gray-500">per night</div>
        </div>
      </div>

      {/* Hotel Info */}
      <div className="p-6">
        {/* Hotel Name and Location */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
            {hotel.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>{hotel.location}</span>
            <span>•</span>
            <span>{hotel.distance}</span>
          </div>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {renderStars(hotel.rating)}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-blue-600">{hotel.reviewScore}</span>
              <span className="text-gray-500"> ({hotel.reviews} reviews)</span>
            </div>
          </div>
          <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
            Excellent
          </div>
        </div>

        {/* Amenities and Features */}
        <div className="space-y-3 mb-6">
          {/* Couple Friendly */}
          {hotel.coupleFriendly && (
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Couple Friendly</span>
            </div>
          )}

          {/* Breakfast */}
          {hotel.breakfast && (
            <div className="flex items-center space-x-2 text-sm">
              <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-green-600 font-medium">Free Breakfast Included</span>
            </div>
          )}

          {/* Special Offers */}
          <div className="flex items-center space-x-2 text-sm">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span className="text-blue-600 font-medium">20% off on F&B</span>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-gray-100 pt-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Total for 1 night</span>
              <div className="text-xs text-gray-500">+ ₹360 taxes & fees</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{formatPrice(hotel.price + 360)}</div>
              <div className="text-xs text-gray-500">incl. taxes</div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onSelect(hotel)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          View Details & Book
        </button>
      </div>
    </div>
  )
}

export default HotelCard 