import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import BusSearch from './components/BusSearch'
import BusFilters from './components/BusFilters'
import BusBooking from './components/BusBooking'

function Bus() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    from: searchParams.get('from') || 'Delhi',
    to: searchParams.get('to') || 'Kanpur',
    date: searchParams.get('date') || '2024-12-15',
    passengers: searchParams.get('passengers') || '1 Passenger',
    busType: searchParams.get('busType') || 'All Types'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    busTypes: [],
    departureTime: 'all',
    arrivalTime: 'all',
    amenities: []
  })

  const [sortBy, setSortBy] = useState('departure')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedBus, setSelectedBus] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'booking', 'confirmation'

  // Enhanced bus data with content from MakeMyTrip
  const buses = [
    {
      id: 1,
      name: 'New India Travels',
      busNumber: 'NIT-1234',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '20:15',
      arrival: '03:45',
      duration: '07h 30m',
      price: 1699,
      originalPrice: 2100,
      discount: 19,
      image: 'https://plus.unsplash.com/premium_photo-1661963208071-9a65b048ebaf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJhdmVscyUyMGJ1c3xlbnwwfHwwfHx8MA%3D%3D',
      busType: 'A/C Seater/Sleeper (2+2)',
      operator: 'New India Travels',
      amenities: ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket', 'Pillow'],
      seats: 32,
      availableSeats: 22,
      rating: 4.7,
      reviews: 18,
      cancellation: 'Free cancellation',
      boardingPoint: 'ISBT Kashmiri Gate',
      droppingPoint: 'Rama Devi Chowraha',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'ISBT Kashmiri Gate (20:15, 08 AUG)',
        'Advant Sector-142 Noida (20:30, 08 AUG)',
        'Zero Point Greater Noida (20:45, 08 AUG)'
      ],
      dropPoints: [
        'Rama Devi Chowraha (03:45, 09 AUG)',
        'Kanpur Bus Stand (04:00, 09 AUG)',
        'Jhakarkati Bus Stand (04:15, 09 AUG)'
      ]
    },
    {
      id: 2,
      name: 'IntrCity SmartBus',
      busNumber: 'ICS-5678',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '22:45',
      arrival: '06:30',
      duration: '07h 45m',
      price: 2419,
      originalPrice: 2800,
      discount: 14,
      image: 'https://images.unsplash.com/photo-1495150434753-f8ceb319e9dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHMlMjBidXN8ZW58MHx8MHx8fDA%3D',
      busType: 'A/C Sleeper (2+1)',
      operator: 'IntrCity SmartBus',
      amenities: ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket', 'Pillow', 'Snacks'],
      seats: 28,
      availableSeats: 15,
      rating: 4.5,
      reviews: 45,
      cancellation: 'Free cancellation',
      boardingPoint: 'Delhi Airport',
      droppingPoint: 'Kanpur Central',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'Delhi Airport (22:45, 08 AUG)',
        'ISBT Kashmiri Gate (23:00, 08 AUG)',
        'Connaught Place (23:15, 08 AUG)'
      ],
      dropPoints: [
        'Kanpur Central (06:30, 09 AUG)',
        'Kanpur Airport (06:45, 09 AUG)',
        'Faizalganj (07:00, 09 AUG)'
      ]
    },
    {
      id: 3,
      name: 'Laxmi Holidays',
      busNumber: 'LH-9012',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '23:20',
      arrival: '07:30',
      duration: '08h 10m',
      price: 2104,
      originalPrice: 2500,
      discount: 16,
      image: 'https://media.istockphoto.com/id/1212045368/photo/blue-bus-driving-on-the-asphalt-road-between-the-yellow-flowering-rapeseed-fields-under.webp?a=1&b=1&s=612x612&w=0&k=20&c=2qO1VC8S-y0Dj_O9unj_um3nlgXVfc_inUr0wHe161c=',
      busType: 'Bharat Benz A/C Seater/Sleeper',
      operator: 'Laxmi Holidays',
      amenities: ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket', 'Pillow', 'Entertainment'],
      seats: 30,
      availableSeats: 7,
      rating: 4.7,
      reviews: 1043,
      cancellation: 'Free cancellation',
      boardingPoint: 'ISBT Kashmiri Gate',
      droppingPoint: 'Faizalganj',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'ISBT Kashmiri Gate (23:20, 08 AUG)',
        'Advant Sector-142 Noida (23:55, 08 AUG)',
        'Zero Point Greater Noida (21:40, 08 AUG)'
      ],
      dropPoints: [
        'Faizalganj (07:30, 09 AUG)',
        'Rama Devi Chowraha (07:45, 09 AUG)',
        'Kanpur Bus Stand (08:00, 09 AUG)'
      ]
    },
    {
      id: 4,
      name: 'UPSRTC Express',
      busNumber: 'UP-3456',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '21:00',
      arrival: '05:00',
      duration: '08h 0m',
      price: 1200,
      originalPrice: 1500,
      discount: 20,
      image: 'https://images.unsplash.com/photo-1646256863976-1ac7b9ed70f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fHRyYXZlbHMlMjBidXN8ZW58MHx8MHx8fDA%3D',
      busType: 'Non-AC Sleeper',
      operator: 'UPSRTC',
      amenities: ['Water Bottle', 'Blanket'],
      seats: 40,
      availableSeats: 25,
      rating: 4.2,
      reviews: 89,
      cancellation: 'Free cancellation',
      boardingPoint: 'ISBT Kashmiri Gate',
      droppingPoint: 'Kanpur Bus Stand',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'ISBT Kashmiri Gate (21:00, 08 AUG)',
        'Delhi Airport (21:15, 08 AUG)',
        'Connaught Place (21:30, 08 AUG)'
      ],
      dropPoints: [
        'Kanpur Bus Stand (05:00, 09 AUG)',
        'Rama Devi Chowraha (05:15, 09 AUG)',
        'Jhakarkati Bus Stand (05:30, 09 AUG)'
      ]
    },
    {
      id: 5,
      name: 'KVS Holidays',
      busNumber: 'KVH-7890',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '19:30',
      arrival: '03:00',
      duration: '07h 30m',
      price: 1899,
      originalPrice: 2200,
      discount: 14,
      image: 'https://images.unsplash.com/photo-1649928210308-5332c0c34665?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fHRyYXZlbHMlMjBidXN8ZW58MHx8MHx8fDA%3D',
      busType: 'A/C Sleeper (2+2)',
      operator: 'KVS Holidays',
      amenities: ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket', 'Pillow', 'Snacks'],
      seats: 32,
      availableSeats: 12,
      rating: 4.6,
      reviews: 156,
      cancellation: 'Free cancellation',
      boardingPoint: 'ISBT Kashmiri Gate',
      droppingPoint: 'Kanpur Central',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'ISBT Kashmiri Gate (19:30, 08 AUG)',
        'Delhi Airport (19:45, 08 AUG)',
        'Connaught Place (20:00, 08 AUG)'
      ],
      dropPoints: [
        'Kanpur Central (03:00, 09 AUG)',
        'Kanpur Airport (03:15, 09 AUG)',
        'Faizalganj (03:30, 09 AUG)'
      ]
    },
    {
      id: 6,
      name: 'Yadav Vishvkarma Tour',
      busNumber: 'YVT-2345',
      from: 'Delhi',
      to: 'Kanpur',
      departure: '18:00',
      arrival: '02:00',
      duration: '08h 0m',
      price: 1599,
      originalPrice: 1900,
      discount: 16,
      image: 'https://images.unsplash.com/photo-1612115814570-1c06230ae028?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fHRyYXZlbHMlMjBidXN8ZW58MHx8MHx8fDA%3D',
      busType: 'A/C Seater (2+2)',
      operator: 'Yadav Vishvkarma Tour And Travel',
      amenities: ['WiFi', 'USB Charging', 'Water Bottle', 'Blanket'],
      seats: 35,
      availableSeats: 18,
      rating: 4.4,
      reviews: 234,
      cancellation: 'Free cancellation',
      boardingPoint: 'ISBT Kashmiri Gate',
      droppingPoint: 'Kanpur Bus Stand',
      runningDays: ['Daily'],
      status: 'On Time',
      pickupPoints: [
        'ISBT Kashmiri Gate (18:00, 08 AUG)',
        'Delhi Airport (18:15, 08 AUG)',
        'Connaught Place (18:30, 08 AUG)'
      ],
      dropPoints: [
        'Kanpur Bus Stand (02:00, 09 AUG)',
        'Rama Devi Chowraha (02:15, 09 AUG)',
        'Jhakarkati Bus Stand (02:30, 09 AUG)'
      ]
    }
  ]

  const [filteredBuses, setFilteredBuses] = useState(buses)

  useEffect(() => {
    let filtered = buses.filter(bus => {
      if (bus.price < filters.priceRange[0] || bus.price > filters.priceRange[1]) return false
      if (filters.busTypes.length > 0 && !filters.busTypes.includes(bus.busType)) return false
      if (filters.departureTime !== 'all') {
        const departureHour = parseInt(bus.departure.split(':')[0])
        if (filters.departureTime === '12 AM - 6 AM' && (departureHour < 0 || departureHour >= 6)) return false
        if (filters.departureTime === '6 AM - 12 PM' && (departureHour < 6 || departureHour >= 12)) return false
        if (filters.departureTime === '12 PM - 6 PM' && (departureHour < 12 || departureHour >= 18)) return false
        if (filters.departureTime === '6 PM - 12 AM' && (departureHour < 18 || departureHour >= 24)) return false
      }
      return true
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'departure': return a.departure.localeCompare(b.departure)
        case 'arrival': return a.arrival.localeCompare(b.arrival)
        case 'price': return a.price - b.price
        case 'price-desc': return b.price - a.price
        case 'duration': return parseInt(a.duration.split('h')[0]) - parseInt(b.duration.split('h')[0])
        case 'rating': return b.rating - a.rating
        case 'popular': return b.reviews - a.reviews
        default: return 0
      }
    })

    setFilteredBuses(filtered)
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

  const handleBusSelect = (bus) => {
    setSelectedBus(bus)
    setBookingStep('booking')
  }

  const handleBookingBack = () => {
    setBookingStep('search')
    setSelectedBus(null)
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
      {/* Bus Search Section */}
      {bookingStep === 'search' && (
        <>
          <BusSearch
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
                <BusFilters
                  filters={filters}
                  setFilters={setFilters}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </div>

              {/* Bus Results */}
              <div className="lg:w-3/4">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Available Buses</h2>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{filteredBuses.length} buses found</span>
                  </div>
                </div>

                <div className="grid gap-6">
                  {filteredBuses.map((bus) => (
                    <div key={bus.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img 
                            src={bus.image} 
                            alt={bus.name}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{bus.name}</h3>
                              <p className="text-gray-600 mb-2">{bus.busType}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                  </svg>
                                  {bus.rating} ({bus.reviews} reviews)
                                </span>
                                <span>•</span>
                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">{bus.status}</span>
                                <span>•</span>
                                <span>{bus.availableSeats} seats left</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-600">
                                {formatPrice(bus.price)}
                              </div>
                              {bus.originalPrice > bus.price && (
                                <div className="text-sm text-gray-500 line-through">
                                  {formatPrice(bus.originalPrice)}
                                </div>
                              )}
                              <div className="text-sm text-gray-500">{bus.duration}</div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                            <div>
                              <span className="text-gray-500">Departure:</span>
                              <div className="font-medium">{bus.departure}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Arrival:</span>
                              <div className="font-medium">{bus.arrival}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Boarding:</span>
                              <div className="font-medium">{bus.boardingPoint}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Dropping:</span>
                              <div className="font-medium">{bus.droppingPoint}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex flex-wrap gap-1">
                                {bus.amenities.slice(0, 4).map((amenity, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                    {amenity}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button 
                              onClick={() => handleBusSelect(bus)}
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

      {/* Bus Booking Section */}
      {bookingStep === 'booking' && selectedBus && (
        <BusBooking
          selectedBus={selectedBus}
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
                Your bus ticket has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">BUS{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bus</span>
                    <span className="font-semibold">{selectedBus?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Operator</span>
                    <span className="font-semibold">{selectedBus?.operator}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">From</span>
                    <span className="font-semibold">{searchData.from}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">To</span>
                    <span className="font-semibold">{searchData.to}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold">{searchData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Departure</span>
                    <span className="font-semibold">{selectedBus?.departure}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Arrival</span>
                    <span className="font-semibold">{selectedBus?.arrival}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setBookingStep('search')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl transition-colors duration-200"
              >
                Book Another Bus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Bus 