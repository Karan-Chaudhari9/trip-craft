import React from 'react'

function FeaturedDestinations() {
  const destinations = [
    {
      id: 1,
      name: 'Goa',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
      rating: 4.8,
      price: '₹15,999',
      duration: '5 Days',
      tag: 'Popular'
    },
    {
      id: 2,
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&h=400&fit=crop',
      rating: 4.9,
      price: '₹45,999',
      duration: '7 Days',
      tag: 'Trending'
    },
    {
      id: 3,
      name: 'Swiss Alps',
      country: 'Switzerland',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      rating: 4.7,
      price: '₹89,999',
      duration: '8 Days',
      tag: 'Luxury'
    },
    {
      id: 4,
      name: 'Tokyo',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop',
      rating: 4.6,
      price: '₹65,999',
      duration: '6 Days',
      tag: 'Culture'
    }
  ]

  return (
    <section className="py-8 sm:py-12 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-800 mb-3">
            <span className="font-medium">Discover</span>{' '}
            <span className="text-blue-600 font-medium">Amazing</span>{' '}
            <span className="font-medium">Destinations</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm px-4">
            Curated collection of premium destinations for discerning travelers
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {destinations.map((destination, index) => (
            <div
              key={destination.id}
              className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Background Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                {/* Tag */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {destination.tag}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/90 backdrop-blur-sm rounded px-2 py-1 flex items-center space-x-1">
                  <svg className="w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-xs font-medium text-slate-800">{destination.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                <div className="mb-2 sm:mb-3">
                  <h3 className="text-base sm:text-lg font-medium text-slate-900 mb-1">{destination.name}</h3>
                  <p className="text-slate-500 text-sm">{destination.country}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg sm:text-xl font-semibold text-blue-600">{destination.price}</p>
                    <p className="text-xs text-slate-500">{destination.duration}</p>
                  </div>
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded text-xs sm:text-sm font-medium transition-colors duration-200">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-6 sm:mt-8">
          <button className="bg-slate-800 hover:bg-slate-900 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-colors duration-200 font-medium text-sm">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedDestinations 