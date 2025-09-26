import React, { useState, useEffect } from 'react'

function HomestaySearch({ searchData, setSearchData, onSearch, isLoading }) {
  const [openDropdown, setOpenDropdown] = useState(null)

  const cities = [
    'Goa', 'Jaipur', 'Manali', 'Udaipur', 'Kerala', 'Darjeeling', 
    'Shimla', 'Ooty', 'Munnar', 'Coorg', 'Rishikesh', 'Varanasi',
    'Amritsar', 'Lucknow', 'Patna', 'Bhopal', 'Indore', 'Nagpur'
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

  const handleDestinationClick = (destination) => {
    setSearchData(prev => ({
      ...prev,
      location: destination
    }))
  }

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
        
        {/* Homestay Image 1 */}
        <div className="absolute inset-0 opacity-30 transition-opacity duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" 
            alt="Cozy Homestay"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Homestay Image 2 */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Heritage Homestay"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Homestay Image 3 */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
            alt="Mountain Homestay"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Homestay Image 4 */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
            alt="Villa Homestay"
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
              Find Your
            </span>{' '}
            <span className="inline-block animate-fade-in-up text-blue-200" style={{ animationDelay: '0.4s' }}>
              Perfect Homestay
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto animate-fade-in-up drop-shadow-md" style={{ animationDelay: '0.6s' }}>
            Experience authentic local hospitality with unique homestays and cozy accommodations
          </p>
        </div>

        {/* Search Form */}
        <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 animate-fade-in-up overflow-hidden" style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 md:gap-4">
            {/* Location */}
            <div className="relative dropdown-container lg:col-span-2">
              <div 
                onClick={() => toggleDropdown('location')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Where are you going?</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.location || 'Enter destination'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'location' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'location' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {cities.map((city) => (
                      <div
                        key={city}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('location', city)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{city}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Check-in Date */}
            <div className="lg:col-span-1">
              <div className="bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 transition-all duration-300 hover:shadow-md">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Check-in</p>
                    <input
                      type="date"
                      value={searchData.checkIn}
                      onChange={(e) => handleInputChange('checkIn', e.target.value)}
                      className="text-sm font-semibold text-gray-900 bg-transparent border-none outline-none w-full"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Check-out Date */}
            <div className="lg:col-span-1">
              <div className="bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 transition-all duration-300 hover:shadow-md">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Check-out</p>
                    <input
                      type="date"
                      value={searchData.checkOut}
                      onChange={(e) => handleInputChange('checkOut', e.target.value)}
                      className="text-sm font-semibold text-gray-900 bg-transparent border-none outline-none w-full"
                      min={searchData.checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Guests */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('guests')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Guests</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.guests}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'guests' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'guests' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <div
                        key={num}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('guests', `${num} Guest${num > 1 ? 's' : ''}`)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{num} Guest{num > 1 ? 's' : ''}</span>
                      </div>
                    ))}
                  </div>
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
                    <span>Search Homestays</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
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

export default HomestaySearch 