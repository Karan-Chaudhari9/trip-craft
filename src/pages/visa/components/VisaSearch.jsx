import React, { useState, useEffect } from 'react'

function VisaSearch({ searchData, setSearchData, onSearch, isLoading }) {
  const [openDropdown, setOpenDropdown] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const countries = [
    'Germany', 'USA', 'UK', 'Canada', 'Australia', 'New Zealand', 'Schengen', 'Japan', 'Singapore',
    'Thailand', 'Malaysia', 'Dubai', 'Qatar', 'Saudi Arabia', 'Turkey', 'Russia', 'China', 'South Korea',
    'France', 'Italy', 'Spain', 'Netherlands', 'Switzerland', 'Austria', 'Belgium', 'Norway', 'Sweden'
  ]

  const visaTypes = [
    'Tourist Visa', 'Business Visa', 'Student Visa', 'Work Visa', 'Transit Visa', 'Medical Visa',
    'Family Visit Visa', 'Conference Visa', 'Employment Visa', 'Research Visa'
  ]

  const nationalities = [
    'Indian', 'Pakistani', 'Bangladeshi', 'Sri Lankan', 'Nepali', 'Bhutanese', 'Maldivian',
    'Afghan', 'Myanmar', 'Cambodian', 'Vietnamese', 'Laotian', 'Thai', 'Malaysian'
  ]

  const purposes = [
    'Leisure', 'Business', 'Education', 'Work', 'Medical Treatment', 'Family Visit',
    'Conference', 'Research', 'Transit', 'Employment'
  ]

  const durations = [
    '15 days', '30 days', '60 days', '90 days', '6 months', '1 year', '2 years', '5 years', '10 years'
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
        
        {/* Visa Image 1 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 0 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Passport and Visa"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Visa Image 2 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 1 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Travel Documents"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Visa Image 3 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 2 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="World Travel"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Visa Image 4 */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${currentImageIndex === 3 ? 'opacity-30' : 'opacity-0'}`}>
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Global Travel"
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
              Apply for Your
            </span>{' '}
            <span className="inline-block animate-fade-in-up text-blue-200" style={{ animationDelay: '0.4s' }}>
              Visa
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto animate-fade-in-up drop-shadow-md" style={{ animationDelay: '0.6s' }}>
            Hassle-free visa application process with expert guidance and fast processing times
          </p>
        </div>

        {/* Search Form */}
        <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 animate-fade-in-up overflow-hidden" style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 md:gap-4">
            {/* Destination Country */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('destination')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Destination</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.destination || 'Select Country'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'destination' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'destination' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {countries.map((country) => (
                      <div
                        key={country}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('destination', country)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{country}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Visa Type */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('visaType')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Visa Type</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.visaType || 'Select Type'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'visaType' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'visaType' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {visaTypes.map((type) => (
                      <div
                        key={type}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('visaType', type)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Nationality */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('nationality')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Nationality</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.nationality || 'Select Nationality'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'nationality' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'nationality' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {nationalities.map((nationality) => (
                      <div
                        key={nationality}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('nationality', nationality)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{nationality}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Purpose */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('purpose')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Purpose</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.purpose || 'Select Purpose'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'purpose' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'purpose' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-64 overflow-y-auto">
                    {purposes.map((purpose) => (
                      <div
                        key={purpose}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('purpose', purpose)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{purpose}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Duration */}
            <div className="relative dropdown-container lg:col-span-1">
              <div 
                onClick={() => toggleDropdown('duration')}
                className="group bg-white hover:bg-gray-50 rounded-2xl border border-gray-200 hover:border-blue-300 px-4 py-3 md:py-4 cursor-pointer transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Duration</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{searchData.duration || 'Select Duration'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${openDropdown === 'duration' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {openDropdown === 'duration' && (
                <div className="fixed top-0 left-0 right-0 bottom-0 z-50" onClick={() => setOpenDropdown(null)}>
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200">
                    {durations.map((duration) => (
                      <div
                        key={duration}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelection('duration', duration)
                        }}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <span className="text-sm text-gray-900">{duration}</span>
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
                    <span>Search Visa</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Popular Destinations */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-white mb-4">Popular Destinations</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Germany', 'USA', 'UK', 'Canada', 'Australia', 'Schengen'
            ].map((country, index) => (
              <button
                key={index}
                onClick={() => {
                  setSearchData(prev => ({
                    ...prev,
                    destination: country
                  }))
                }}
                className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors duration-200 border border-white/30"
              >
                {country}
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

export default VisaSearch 