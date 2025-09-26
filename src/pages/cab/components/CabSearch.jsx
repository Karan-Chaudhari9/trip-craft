import React, { useState, useEffect } from 'react'

function CabSearch({ searchData, setSearchData, onSearch, isLoading }) {
  const [openDropdown, setOpenDropdown] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
    'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam'
  ]

  const cabTypes = [
    'Hatchback', 'Sedan', 'SUV', 'Luxury', 'Premium', 'Mini', 'Auto Rickshaw', 'Bike'
  ]

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const toggleDropdown = (field) => {
    setOpenDropdown(openDropdown === field ? null : field)
  }

  const handleSelection = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
    setOpenDropdown(null)
  }

  // Image carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % 4)
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <section className="relative py-8 md:py-12 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background Images Carousel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Cab Image 1 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 0 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Modern Taxi"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Cab Image 2 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 1 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://plus.unsplash.com/premium_photo-1729936564623-147c3d6d0bd9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FifGVufDB8fDB8fHww" 
            alt="City Transportation"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Cab Image 3 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 2 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1512978341745-19a0952628c6?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Premium Cab"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Cab Image 4 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 3 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1610886023290-6ba32b20e354?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhYnxlbnwwfHwwfHx8MA%3D%3D" 
            alt="City Travel"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/20 to-gray-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg">
            <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Book Your
            </span>{' '}
            <span className="inline-block animate-fade-in-up text-blue-200" style={{ animationDelay: '0.4s' }}>
              Cab Ride
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto animate-fade-in-up drop-shadow-md" style={{ animationDelay: '0.6s' }}>
            Safe, reliable, and comfortable cab rides across the city with the best drivers and competitive prices
          </p>
        </div>

        {/* Search Form */}
        <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 md:gap-4">
            {/* Pickup Location */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('pickup')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Pickup Location</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.pickup || 'Select Pickup'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'pickup' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'pickup' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-[9999] max-h-64 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('pickup', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                    >
                      <span className="text-sm text-gray-900">{city}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dropoff Location */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('dropoff')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Dropoff Location</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.dropoff || 'Select Dropoff'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'dropoff' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'dropoff' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-[9999] max-h-64 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('dropoff', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                    >
                      <span className="text-sm text-gray-900">{city}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date */}
            <div className="lg:col-span-1">
              <div className="bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 transition-all duration-300 hover:shadow-md">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Date</p>
                    <input
                      type="date"
                      value={searchData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="text-sm font-semibold text-gray-900 bg-transparent border-none outline-none w-full"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Time */}
            <div className="lg:col-span-1">
              <div className="bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 transition-all duration-300 hover:shadow-md">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Time</p>
                    <input
                      type="time"
                      value={searchData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="text-sm font-semibold text-gray-900 bg-transparent border-none outline-none w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Cab Type */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('cabType')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17a2 2 0 11-4 0 2 2 0 014 0zM20 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17H4a2 2 0 01-2-2v-5a2 2 0 011-1.73l.27-.27A2 2 0 014.56 8H19.44a2 2 0 011.29.7l.27.27A1 1 0 0122 10v5a2 2 0 01-2 2h-1" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Cab Type</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.cabType || 'Select Type'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'cabType' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'cabType' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-[9999] max-h-64 overflow-y-auto">
                  {cabTypes.map((type) => (
                    <div
                      key={type}
                      onClick={() => handleSelection('cabType', type)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                    >
                      <span className="text-sm text-gray-900">{type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <div className="lg:col-span-1">
              <button 
                onClick={onSearch}
                disabled={isLoading}
                className="w-full h-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none min-h-[52px] flex items-center justify-center shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Searching...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <span>Search Cabs</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Popular Routes */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-white mb-4">Popular Routes</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { from: 'Mumbai Airport', to: 'Mumbai City' },
              { from: 'Delhi Airport', to: 'Delhi City' },
              { from: 'Bangalore Airport', to: 'Bangalore City' },
              { from: 'Pune', to: 'Mumbai' }
            ].map((route, index) => (
              <button
                key={index}
                onClick={() => {
                  setSearchData(prev => ({
                    ...prev,
                    pickup: route.from,
                    dropoff: route.to
                  }))
                }}
                className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors duration-200 border border-white/30"
              >
                {route.from} → {route.to}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(50px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1.2s ease-out both;
        }
      `}</style>
    </section>
  )
}

export default CabSearch 