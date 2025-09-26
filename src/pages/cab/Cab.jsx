import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CabSearch from './components/CabSearch'
import CabFilters from './components/CabFilters'
import CabBooking from './components/CabBooking'

function Cab() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    pickup: searchParams.get('pickup') || 'Mumbai',
    dropoff: searchParams.get('destination') || searchParams.get('dropoff') || 'Pune',
    date: searchParams.get('date') || '2024-12-15',
    time: searchParams.get('time') || '10:00',
    passengers: searchParams.get('passengers') || '2 Passengers',
    cabType: searchParams.get('cabType') || 'Sedan'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    cabTypes: [],
    rating: 'all'
  })

  const [sortBy, setSortBy] = useState('price')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCab, setSelectedCab] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'booking', 'confirmation'

  // Enhanced cab data with more realistic details
  const cabs = [
    {
      id: 1,
      name: 'UberX',
      driver: 'Rajesh Kumar',
      rating: 4.8,
      price: 450,
      estimatedTime: '5 min',
      cabType: 'Sedan',
      features: ['AC', 'GPS', 'Card Payment'],
      image: 'https://plus.unsplash.com/premium_photo-1729018715403-6f63cfec7c5e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGNhYnxlbnwwfHwwfHx8MA%3D%3D',
      carModel: 'Swift Dzire',
      carNumber: 'MH-01-AB-1234',
      languages: ['English', 'Hindi', 'Marathi'],
      experience: '5 years',
      trips: 1250,
      cancellation: 'Free cancellation till 5 minutes',
      amenities: ['AC', 'GPS Navigation', 'Card Payment', 'Professional Driver']
    },
    {
      id: 2,
      name: 'Ola Prime',
      driver: 'Amit Singh',
      rating: 4.6,
      price: 380,
      estimatedTime: '8 min',
      cabType: 'SUV',
      features: ['AC', 'GPS', 'Card Payment', 'Premium'],
      image: 'https://images.unsplash.com/photo-1544919987-20988d5b0404?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGNhYnxlbnwwfHwwfHx8MA%3D%3D',
      carModel: 'Innova Crysta',
      carNumber: 'MH-02-CD-5678',
      languages: ['English', 'Hindi', 'Punjabi'],
      experience: '7 years',
      trips: 2100,
      cancellation: 'Free cancellation till 10 minutes',
      amenities: ['AC', 'GPS Navigation', 'Card Payment', 'Premium Service', 'Spacious']
    },
    {
      id: 3,
      name: 'Meru Cabs',
      driver: 'Suresh Patel',
      rating: 4.4,
      price: 520,
      estimatedTime: '3 min',
      cabType: 'Sedan',
      features: ['AC', 'GPS', 'Card Payment', 'Professional'],
      image: 'https://images.unsplash.com/photo-1512978341745-19a0952628c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhYnxlbnwwfHwwfHx8MA%3D%3D',
      carModel: 'Honda City',
      carNumber: 'MH-03-EF-9012',
      languages: ['English', 'Hindi', 'Gujarati'],
      experience: '8 years',
      trips: 1800,
      cancellation: 'Free cancellation till 15 minutes',
      amenities: ['AC', 'GPS Navigation', 'Card Payment', 'Professional Service', 'Clean Car']
    },
    {
      id: 4,
      name: 'BlaBla Car',
      driver: 'Priya Sharma',
      rating: 4.7,
      price: 320,
      estimatedTime: '12 min',
      cabType: 'Hatchback',
      features: ['AC', 'GPS', 'Card Payment'],
      image: 'https://plus.unsplash.com/premium_photo-1729936564623-147c3d6d0bd9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FifGVufDB8fDB8fHww',
      carModel: 'Maruti Swift',
      carNumber: 'MH-04-GH-3456',
      languages: ['English', 'Hindi'],
      experience: '3 years',
      trips: 890,
      cancellation: 'Free cancellation till 2 minutes',
      amenities: ['AC', 'GPS Navigation', 'Card Payment', 'Economical']
    },
    {
      id: 5,
      name: 'Rapido',
      driver: 'Kumar Ramesh',
      rating: 4.3,
      price: 150,
      estimatedTime: '2 min',
      cabType: 'Bike',
      features: ['Helmet', 'GPS'],
      image: 'https://plus.unsplash.com/premium_photo-1729018715734-ae43c1fb56de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fGNhYnxlbnwwfHwwfHx8MA%3D%3D',
      carModel: 'Honda Activa',
      carNumber: 'MH-05-IJ-7890',
      languages: ['English', 'Hindi', 'Tamil'],
      experience: '4 years',
      trips: 650,
      cancellation: 'Free cancellation till 1 minute',
      amenities: ['Helmet Provided', 'GPS Navigation', 'Quick Pickup', 'Economical']
    },
    {
      id: 6,
      name: 'Auto Rickshaw',
      driver: 'Abdul Rahman',
      rating: 4.2,
      price: 120,
      estimatedTime: '1 min',
      cabType: 'Auto Rickshaw',
      features: ['Meter', 'Local Knowledge'],
      image: 'https://images.unsplash.com/photo-1728901342181-88b7ff7f6e44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJpa3NoYXd8ZW58MHx8MHx8fDA%3D',
      carModel: 'Bajaj RE',
      carNumber: 'MH-06-KL-2345',
      languages: ['English', 'Hindi', 'Urdu'],
      experience: '10 years',
      trips: 3200,
      cancellation: 'Free cancellation till 30 seconds',
      amenities: ['Metered Fare', 'Local Routes', 'Quick Pickup', 'Economical']
    }
  ]

  const [filteredCabs, setFilteredCabs] = useState(cabs)

  useEffect(() => {
    let filtered = cabs.filter(cab => {
      if (cab.price < filters.priceRange[0] || cab.price > filters.priceRange[1]) return false
      if (filters.cabTypes.length > 0 && !filters.cabTypes.includes(cab.cabType)) return false
      if (filters.rating !== 'all' && cab.rating < parseFloat(filters.rating)) return false
      return true
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price
        case 'price-desc': return b.price - a.price
        case 'rating': return b.rating - a.rating
        case 'time': return parseInt(a.estimatedTime.split(' ')[0]) - parseInt(b.estimatedTime.split(' ')[0])
        case 'popular': return b.trips - a.trips
        default: return 0
      }
    })

    setFilteredCabs(filtered)
  }, [filters, sortBy])

  const handleSearch = () => {
    setIsLoading(true)
    setTimeout(() => {
      const params = new URLSearchParams()
      Object.entries(searchData).forEach(([key, value]) => {
        if (value) params.set(key, value)
      })
      setSearchParams(params)
      setIsLoading(false)
    }, 1000)
  }

  const handleCabSelect = (cab) => {
    setSelectedCab(cab)
    setBookingStep('booking')
  }

  const handleBookingBack = () => {
    setBookingStep('search')
    setSelectedCab(null)
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Booking confirmed:', bookingData)
    setBookingStep('confirmation')
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cab Search Section */}
      {bookingStep === 'search' && (
        <>
          <CabSearch
            searchData={searchData}
            setSearchData={setSearchData}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <div className="lg:w-1/4">
                <CabFilters
                  filters={filters}
                  setFilters={setFilters}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </div>

              {/* Cab Results */}
              <div className="lg:w-3/4">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Available Cabs</h2>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{filteredCabs.length} cabs found</span>
                  </div>
                </div>

                <div className="grid gap-6">
                  {filteredCabs.map((cab) => (
                    <div key={cab.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img 
                            src={cab.image} 
                            alt={cab.name}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{cab.name}</h3>
                              <p className="text-gray-600 mb-2">{cab.driver} • {cab.carModel}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>⭐ {cab.rating} ({cab.trips} trips)</span>
                                <span>•</span>
                                <span>{cab.experience} experience</span>
                                <span>•</span>
                                <span>{cab.cabType}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-600">
                                {formatPrice(cab.price)}
                              </div>
                              <div className="text-sm text-gray-500">Estimated arrival: {cab.estimatedTime}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex flex-wrap gap-1">
                                {cab.features.map((feature, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button 
                              onClick={() => handleCabSelect(cab)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                            >
                              Book Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Cab Booking Section */}
      {bookingStep === 'booking' && selectedCab && (
        <CabBooking
          selectedCab={selectedCab}
          searchData={searchData}
          onBack={handleBookingBack}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* Booking Confirmation */}
      {bookingStep === 'confirmation' && (
        <div className="min-h-screen flex items-center justify-center py-8">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-8">
                Your cab has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">CAB{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cab</span>
                    <span className="font-semibold">{selectedCab?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Driver</span>
                    <span className="font-semibold">{selectedCab?.driver}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">From</span>
                    <span className="font-semibold">{searchData.pickup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">To</span>
                    <span className="font-semibold">{searchData.dropoff}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Time</span>
                    <span className="font-semibold">{searchData.date} at {searchData.time}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setBookingStep('search')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl transition-colors duration-200"
              >
                Book Another Cab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cab 