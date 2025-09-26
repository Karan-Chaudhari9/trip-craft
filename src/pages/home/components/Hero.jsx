import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Hero() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('hotels')
  const [searchData, setSearchData] = useState({
    location: '',
    departure: '',
    arrival: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    passengers: '',
    from: '',
    to: '',
    date: '',
    pickup: '',
    destination: '',
    visaType: '',
    nationality: ''
  })

  const tabs = [
    { 
      id: 'flights', 
      label: 'Flight', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      )
    },
    { 
      id: 'hotels', 
      label: 'Hotel', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    { 
      id: 'cabs', 
      label: 'Cabs', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17a2 2 0 11-4 0 2 2 0 014 0zM20 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17H4a2 2 0 01-2-2v-5a2 2 0 011-1.73l.27-.27A2 2 0 014.56 8H19.44a2 2 0 011.29.7l.27.27A1 1 0 0122 10v5a2 2 0 01-2 2h-1" />
        </svg>
      )
    },
    { 
      id: 'trains', 
      label: 'Train', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 2L3 14h9l4-4V2z" />
        </svg>
      )
    },
    { 
      id: 'buses', 
      label: 'Bus', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17a2 2 0 11-4 0 2 2 0 014 0zM20 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17H4a2 2 0 01-2-2v-5a2 2 0 011-1.73l.27-.27A2 2 0 014.56 8H19.44a2 2 0 011.29.7l.27.27A1 1 0 0122 10v5a2 2 0 01-2 2h-1" />
        </svg>
      )
    },
    { 
      id: 'cruises', 
      label: 'Cruise', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      id: 'homestays', 
      label: 'Homestay', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      id: 'visa', 
      label: 'Visa', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    }
  ]

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Clear search data when switching tabs
  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setSearchData({
      location: '',
      departure: '',
      arrival: '',
      checkIn: '',
      checkOut: '',
      guests: '',
      passengers: '',
      from: '',
      to: '',
      date: '',
      pickup: '',
      destination: '',
      visaType: '',
      nationality: ''
    })
    setOpenDropdown(null)
    setShowDatePicker(null)
  }

  // Sample data for dropdowns
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Goa']
  const countries = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Singapore', 'Thailand']
  const visaTypes = ['Tourist Visa', 'Business Visa', 'Student Visa', 'Work Visa', 'Transit Visa']

  // State for dropdown visibility
  const [openDropdown, setOpenDropdown] = useState(null)
  const [showDatePicker, setShowDatePicker] = useState(null)

  // Handle dropdown toggle
  const toggleDropdown = (field) => {
    setOpenDropdown(openDropdown === field ? null : field)
    setShowDatePicker(null)
  }

  // Handle date picker toggle
  const toggleDatePicker = (field) => {
    setShowDatePicker(showDatePicker === field ? null : field)
    setOpenDropdown(null)
  }

  // Handle selection from dropdown
  const handleSelection = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
    setOpenDropdown(null)
  }

  // Handle date selection
  const handleDateSelection = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
    setShowDatePicker(null)
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setOpenDropdown(null)
        setShowDatePicker(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = () => {
    console.log('Search data:', searchData)
    
    // Navigate to appropriate page based on active tab
    const params = new URLSearchParams()
    Object.entries(searchData).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    
    const routeMap = {
      flights: '/flight',
      hotels: '/hotel',
      trains: '/train',
      buses: '/bus',
      cruises: '/cruise',
      cabs: '/cab',
      homestays: '/homestay',
      visa: '/visa'
    }
    
    const route = routeMap[activeTab] || `/${activeTab}`
    navigate(`${route}?${params.toString()}`)
  }

  const renderSearchFields = () => {
    switch (activeTab) {
      case 'flights':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-xs sm:text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('departure')}
                className="bg-white border border-blue-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-blue-900 font-medium text-sm sm:text-base truncate">
                    {searchData.departure || 'Search Destination'}
                  </div>
                </div>
              </div>
              {openDropdown === 'departure' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('departure', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-xs sm:text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('date')}
                className="bg-white border border-blue-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-blue-900 font-medium text-sm sm:text-base truncate">
                    {searchData.date || 'Departure'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'date' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('arrival')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.arrival || 'Return'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'arrival' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('arrival', e.target.value)}
                    min={searchData.date || new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-xs sm:text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('passengers')}
                className="bg-white border border-blue-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-blue-900 font-medium text-sm sm:text-base truncate">
                    {searchData.passengers || 'Add Guest'}
                  </div>
                </div>
              </div>
              {openDropdown === 'passengers' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('passengers', `${num} Passenger${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Passenger{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'hotels':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-xs sm:text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('location')}
                className="bg-white border border-blue-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-blue-900 font-medium text-sm sm:text-base truncate">
                    {searchData.location || 'Search Destination'}
                  </div>
                </div>
              </div>
              {openDropdown === 'location' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('location', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-xs sm:text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('checkIn')}
                className="bg-white border border-blue-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-blue-900 font-medium text-sm sm:text-base truncate">
                    {searchData.checkIn || 'Check In'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'checkIn' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('checkIn', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('checkOut')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.checkOut || 'Check Out'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'checkOut' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('checkOut', e.target.value)}
                    min={searchData.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('guests')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.guests || 'Add Guest'}
                  </div>
                </div>
              </div>
              {openDropdown === 'guests' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('guests', `${num} Guest${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Guest{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'cabs':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('pickup')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.pickup || 'Pickup Location'}
                  </div>
                </div>
              </div>
              {openDropdown === 'pickup' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('pickup', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('date')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.date || 'Pickup Date'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'date' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Destination</label>
              <div 
                onClick={() => toggleDropdown('destination')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.destination || 'Drop Location'}
                  </div>
                </div>
              </div>
              {openDropdown === 'destination' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('destination', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('passengers')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.passengers || 'Add Passengers'}
                  </div>
                </div>
              </div>
              {openDropdown === 'passengers' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('passengers', `${num} Passenger${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Passenger{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'trains':
      case 'buses':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('from')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.from || 'From Station'}
                  </div>
                </div>
              </div>
              {openDropdown === 'from' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('from', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">To</label>
              <div 
                onClick={() => toggleDropdown('to')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.to || 'To Station'}
                  </div>
                </div>
              </div>
              {openDropdown === 'to' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('to', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('date')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.date || 'Travel Date'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'date' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('passengers')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.passengers || 'Add Passengers'}
                  </div>
                </div>
              </div>
              {openDropdown === 'passengers' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('passengers', `${num} Passenger${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Passenger{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'cruises':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('departure')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.departure || 'Departure Port'}
                  </div>
                </div>
              </div>
              {openDropdown === 'departure' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {['Mumbai Port', 'Goa Port', 'Kochi Port', 'Chennai Port', 'Visakhapatnam Port'].map((port) => (
                    <div
                      key={port}
                      onClick={() => handleSelection('departure', port)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {port}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('date')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.date || 'Departure Date'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'date' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Duration</label>
              <div 
                onClick={() => toggleDropdown('duration')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.duration || 'Select Duration'}
                  </div>
                </div>
              </div>
              {openDropdown === 'duration' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {['3-5 Days', '7-10 Days', '14 Days', '21 Days'].map((duration) => (
                    <div
                      key={duration}
                      onClick={() => handleSelection('duration', duration)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {duration}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('passengers')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.passengers || 'Add Guests'}
                  </div>
                </div>
              </div>
              {openDropdown === 'passengers' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('passengers', `${num} Guest${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Guest{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'homestays':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Where</label>
              <div 
                onClick={() => toggleDropdown('location')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.location || 'Search Destination'}
                  </div>
                </div>
              </div>
              {openDropdown === 'location' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      onClick={() => handleSelection('location', city)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('checkIn')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.checkIn || 'Check In'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'checkIn' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('checkIn', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('checkOut')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.checkOut || 'Check Out'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'checkOut' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('checkOut', e.target.value)}
                    min={searchData.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Who</label>
              <div 
                onClick={() => toggleDropdown('guests')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.guests || 'Add Guest'}
                  </div>
                </div>
              </div>
              {openDropdown === 'guests' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div
                      key={num}
                      onClick={() => handleSelection('guests', `${num} Guest${num > 1 ? 's' : ''}`)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {num} Guest{num > 1 ? 's' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      case 'visa':
        return (
          <>
            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Country</label>
              <div 
                onClick={() => toggleDropdown('destination')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.destination || 'Select Country'}
                  </div>
                </div>
              </div>
              {openDropdown === 'destination' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {countries.map((country) => (
                    <div
                      key={country}
                      onClick={() => handleSelection('destination', country)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {country}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Visa Type</label>
              <div 
                onClick={() => toggleDropdown('visaType')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.visaType || 'Select Visa Type'}
                  </div>
                </div>
              </div>
              {openDropdown === 'visaType' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100]">
                  {visaTypes.map((type) => (
                    <div
                      key={type}
                      onClick={() => handleSelection('visaType', type)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {type}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Add date</label>
              <div 
                onClick={() => toggleDatePicker('date')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.date || 'Travel Date'}
                  </div>
                </div>
              </div>
              {showDatePicker === 'date' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] p-4">
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    onChange={(e) => handleDateSelection('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 group dropdown-container relative">
              <label className="text-blue-600 text-sm mb-2 block">Nationality</label>
              <div 
                onClick={() => toggleDropdown('nationality')}
                className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center space-x-3 transition-all duration-300 cursor-pointer hover:border-blue-300 hover:shadow-sm"
              >
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <div className="text-blue-900 font-medium">
                    {searchData.nationality || 'Your Nationality'}
                  </div>
                </div>
              </div>
              {openDropdown === 'nationality' && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-blue-200 z-[100] max-h-60 overflow-y-auto">
                  {countries.map((country) => (
                    <div
                      key={country}
                      onClick={() => handleSelection('nationality', country)}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                    >
                      {country}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image with Motion */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop"
          alt="Scenic mountain village"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>
        {/* Animated Particles Effect */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-400 rounded-full animate-float shadow-lg"></div>
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-blue-300 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-white rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-blue-400 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>
       
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
          {/* Hero Text */}
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-tight animate-slide-up drop-shadow-lg">
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Start your
              </span>{' '}
              <span className="inline-block animate-fade-in-up text-blue-400" style={{ animationDelay: '0.4s' }}>
                unforgettable
              </span>{' '}
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                journey
              </span>{' '}
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                with us
              </span>
            </h1>

            <div className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto font-light animate-slide-up-delay drop-shadow-lg px-4">
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '1s' }}>
                Best travel for your journey
              </span>{' '}
              <span className="inline-block animate-fade-in-up text-blue-300" style={{ animationDelay: '1.2s' }}>
                begins now
              </span>
            </div>
            
            
          </div>

          {/* Enhanced Search Component */}
          <div className="relative max-w-5xl mx-auto animate-fade-in-up px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-2xl">
                            {/* Service Tabs */}
              <div className="flex overflow-x-auto scrollbar-hide bg-white border-b border-gray-200">
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap transition-all duration-300 ease-out relative flex-1 ${
                      activeTab === tab.id
                        ? 'text-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span className={`transition-all duration-300 ease-out ${
                      activeTab === tab.id 
                        ? 'text-blue-500' 
                        : 'text-gray-400'
                    }`}>
                      {tab.icon}
                    </span>
                    <span className={`text-xs sm:text-sm font-medium transition-all duration-300 ease-out ${
                      activeTab === tab.id 
                        ? 'text-gray-900 font-semibold' 
                        : 'text-gray-600'
                    }`}>
                      {tab.label}
                    </span>
                    {/* Blue underline like navbar */}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300 ease-out ${
                      activeTab === tab.id ? 'w-full' : 'w-0'
                    }`}></span>
                  </button>
                ))}
              </div>

              {/* Search Fields Container */}
              <div className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 items-end">
                  {/* Dynamic Search Fields */}
                  {renderSearchFields()}

                  {/* Search Button */}
                  <div className="flex-shrink-0 w-full lg:w-auto">
                    <button 
                      onClick={handleSearch}
                      className="w-full lg:w-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-500 ease-out transform hover:scale-105 hover:shadow-xl shadow-lg group flex items-center justify-center space-x-2 font-semibold text-base sm:text-lg"
                    >
                      <span>Search Result</span>
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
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
        
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        @keyframes typewriter {
          from { 
            width: 0; 
            opacity: 0; 
          }
          to { 
            width: 100%; 
            opacity: 1; 
          }
        }
        
        @keyframes glow {
          0%, 100% { 
            text-shadow: 0 0 5px rgba(255, 183, 3, 0.5); 
          }
          50% { 
            text-shadow: 0 0 20px rgba(255, 183, 3, 0.8), 0 0 30px rgba(255, 183, 3, 0.6); 
          }
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px); 
          }
          50% { 
            transform: translateY(-10px); 
          }
        }
        
        @keyframes shimmer {
          0% { 
            background-position: -200% center; 
          }
          100% { 
            background-position: 200% center; 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        
        .animate-slide-up-delay {
          animation: slide-up 1s ease-out 0.2s both;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1.2s ease-out both;
        }
        
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255, 183, 3, 0.3), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

export default Hero