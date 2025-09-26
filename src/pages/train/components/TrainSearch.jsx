import React, { useState, useEffect } from 'react'

function TrainSearch({ searchData, setSearchData, onSearch, isLoading }) {
  const [openDropdown, setOpenDropdown] = useState(null)

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 
    'Pune', 'Ahmedabad', 'Jaipur', 'Goa', 'Kochi', 'Varanasi',
    'Amritsar', 'Lucknow', 'Patna', 'Bhopal', 'Indore', 'Nagpur'
  ]

  const classes = ['All Classes', '1A - First AC', '2A - Second AC', '3A - Third AC', 'SL - Sleeper', 'CC - Chair Car', '2S - Second Sitting']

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

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleDestinationClick = (destination) => {
    setSearchData(prev => ({
      ...prev,
      from: destination
    }))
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
        
        {/* Train Image 1 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 0 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1592844002373-a55ecd7af140?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Indian Railways"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Train Image 2 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 1 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1637995735729-c43250f1ef47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGluZGlhbiUyMHJhaWx3YXl8ZW58MHx8MHx8fDA%3D" 
            alt="Train Station"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Train Image 3 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 2 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1628144527410-a4ba57eff3ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGluZGlhbiUyMHJhaWx3YXl8ZW58MHx8MHx8fDA%3D" 
            alt="Railway Track"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Train Image 4 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 3 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&https://images.unsplash.com/photo-1639494095806-1680b909cb33?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGluZGlhbiUyMHJhaWx3YXl8ZW58MHx8MHx8fDA%3Dauto=format&fit=crop&w=2069&q=80" 
            alt="Modern Train"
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
              Train Journey
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto animate-fade-in-up drop-shadow-md" style={{ animationDelay: '0.6s' }}>
            Discover and book train tickets with the best prices and comfortable journeys across India
          </p>
        </div>

        {/* Search Form */}
        <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 animate-fade-in-up overflow-hidden" style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 md:gap-4">
            {/* From */}
            <div className="relative dropdown-container lg:col-span-2">
              <div 
                onClick={() => toggleDropdown('from')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">From</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.from || 'Enter source'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'from' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'from' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {cities.map((city) => (
                      <div
                        key={city}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('from', city)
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

            {/* To */}
            <div className="relative dropdown-container lg:col-span-2">
              <div 
                onClick={() => toggleDropdown('to')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">To</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.to || 'Enter destination'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'to' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'to' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {cities.map((city) => (
                      <div
                        key={city}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('to', city)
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

            {/* Class */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('class')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Class</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.class}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'class' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'class' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200">
                    {classes.map((classOption) => (
                      <div
                        key={classOption}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('class', classOption)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{classOption}</span>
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
                    <span>Search Trains</span>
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

export default TrainSearch 