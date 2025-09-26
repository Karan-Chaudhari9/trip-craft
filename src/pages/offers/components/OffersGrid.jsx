import React from 'react'

function OffersGrid({ offers, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 animate-pulse">
            <div className="aspect-square bg-slate-200 rounded-lg mb-4"></div>
            <div className="h-4 bg-slate-200 rounded mb-3"></div>
            <div className="h-3 bg-slate-200 rounded mb-3"></div>
            <div className="h-8 bg-slate-200 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  if (offers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No offers found</h3>
        <p className="text-slate-600">Try adjusting your search criteria or filters</p>
      </div>
    )
  }

  // Updated offers with better online images
  const updatedOffers = offers.map((offer, index) => {
    const images = [
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=500&fit=crop'
    ]
    
    return {
      ...offer,
      image: images[index % images.length]
    }
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {updatedOffers.map((offer) => (
        <div 
          key={offer.id} 
          className="group bg-white rounded-xl shadow-sm hover:shadow-lg border border-slate-200 overflow-hidden transition-all duration-300 hover:scale-105"
        >
          {/* Image Section */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            
            {/* Top Left Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {/* Category Badge */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                <span className="text-sm font-semibold text-slate-800 capitalize">{offer.category}</span>
              </div>
              
              {/* Featured Badge */}
              {offer.featured && (
                <div className="bg-yellow-400 text-slate-900 px-3 py-1.5 rounded-lg flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-bold">Featured</span>
                </div>
              )}
            </div>

            {/* Top Right Badges */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {/* Discount Badge */}
              <div className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold">
                {offer.discount}
              </div>
              
              {/* Rating */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center space-x-1">
                <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-semibold text-slate-800">{offer.rating}</span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-4">
            {/* Title */}
            <h3 className="text-base font-semibold text-slate-900 mb-3 line-clamp-2 leading-tight min-h-[2.5rem]">
              {offer.title}
            </h3>
            
            {/* Price Section */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-baseline space-x-2">
                  <span className="text-xl font-bold text-blue-600">{offer.discountedPrice}</span>
                  <span className="text-sm text-slate-500 line-through">{offer.originalPrice}</span>
                </div>
                <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-medium">
                  Save {offer.savings}
                </span>
              </div>
            </div>

            {/* Destinations */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1.5">
                {offer.destinations.slice(0, 3).map((dest, index) => (
                  <span key={index} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium">
                    {dest}
                  </span>
                ))}
                {offer.destinations.length > 3 && (
                  <span className="text-xs text-slate-500 font-medium">+{offer.destinations.length - 3} more</span>
                )}
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 text-sm shadow-sm hover:shadow-md">
              <span>Book Now</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default OffersGrid 