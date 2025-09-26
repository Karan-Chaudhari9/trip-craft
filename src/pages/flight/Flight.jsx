import React, { useState, useEffect } from 'react'
import FlightSearch from './components/FlightSearch'
import FlightFilters from './components/FlightFilters'
import FlightResults from './components/FlightResults'
import FlightBooking from './components/FlightBooking'

function Flight() {
  const [searchData, setSearchData] = useState({
    from: 'Mumbai',
    to: 'Delhi',
    date: '2024-12-15',
    returnDate: '',
    tripType: 'oneWay', // 'oneWay', 'roundTrip', 'multiCity'
    passengers: {
      adults: 1,
      children: 0,
      infants: 0
    },
    class: 'Economy'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    airlines: [],
    stops: 'all',
    departureTime: 'all',
    arrivalTime: 'all',
    refundable: false,
    directFlights: false,
    mealIncluded: false,
    wifiAvailable: false
  })

  const [sortBy, setSortBy] = useState('price')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'booking', 'confirmation'

  // Enhanced flight data with more realistic details
  const flights = [
    {
      id: 1,
      airline: 'IndiGo',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/IndiGo_logo.svg/1200px-IndiGo_logo.svg.png',
      flightNumber: '6E-123',
      departure: '06:00',
      arrival: '08:15',
      duration: '2h 15m',
      price: 4500,
      baseFare: 3800,
      taxes: 700,
      stops: 0,
      aircraft: 'A320neo',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T1',
      arrivalTerminal: 'T3',
      availableSeats: 45,
      features: ['refundable', 'meals', 'wifi', 'priority-boarding'],
      baggage: {
        cabin: '7 kg',
        checked: '15 kg'
      },
      cancellation: 'Free cancellation till 24 hours',
      meal: 'Meal included',
      wifi: 'Free WiFi available'
    },
    {
      id: 2,
      airline: 'Air India',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7c/Air_India_Logo.svg/1200px-Air_India_Logo.svg.png',
      flightNumber: 'AI-456',
      departure: '08:30',
      arrival: '10:45',
      duration: '2h 15m',
      price: 5200,
      baseFare: 4400,
      taxes: 800,
      stops: 0,
      aircraft: 'B787-8',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T2',
      arrivalTerminal: 'T3',
      availableSeats: 32,
      features: ['meals', 'entertainment'],
      baggage: {
        cabin: '8 kg',
        checked: '20 kg'
      },
      cancellation: 'Free cancellation till 2 hours',
      meal: 'Meal included',
      wifi: 'Paid WiFi available'
    },
    {
      id: 3,
      airline: 'Vistara',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/Vistara_logo.svg/1200px-Vistara_logo.svg.png',
      flightNumber: 'UK-789',
      departure: '10:15',
      arrival: '12:30',
      duration: '2h 15m',
      price: 3800,
      baseFare: 3200,
      taxes: 600,
      stops: 1,
      aircraft: 'A320neo',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T1',
      arrivalTerminal: 'T3',
      availableSeats: 28,
      features: ['refundable', 'wifi'],
      baggage: {
        cabin: '7 kg',
        checked: '15 kg'
      },
      cancellation: 'Free cancellation till 12 hours',
      meal: 'Meal not included',
      wifi: 'Free WiFi available'
    },
    {
      id: 4,
      airline: 'SpiceJet',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/SpiceJet_logo.svg/1200px-SpiceJet_logo.svg.png',
      flightNumber: 'SG-234',
      departure: '12:45',
      arrival: '15:00',
      duration: '2h 15m',
      price: 3200,
      baseFare: 2700,
      taxes: 500,
      stops: 0,
      aircraft: 'B737-800',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T1',
      arrivalTerminal: 'T3',
      availableSeats: 55,
      features: [],
      baggage: {
        cabin: '7 kg',
        checked: '15 kg'
      },
      cancellation: 'Free cancellation till 6 hours',
      meal: 'Meal not included',
      wifi: 'No WiFi'
    },
    {
      id: 5,
      airline: 'GoAir',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/GoAir_logo.svg/1200px-GoAir_logo.svg.png',
      flightNumber: 'G8-567',
      departure: '15:30',
      arrival: '17:45',
      duration: '2h 15m',
      price: 4100,
      baseFare: 3500,
      taxes: 600,
      stops: 0,
      aircraft: 'A320neo',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T1',
      arrivalTerminal: 'T3',
      availableSeats: 38,
      features: ['refundable'],
      baggage: {
        cabin: '7 kg',
        checked: '15 kg'
      },
      cancellation: 'Free cancellation till 24 hours',
      meal: 'Meal not included',
      wifi: 'No WiFi'
    },
    {
      id: 6,
      airline: 'AirAsia India',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/AirAsia_logo.svg/1200px-AirAsia_logo.svg.png',
      flightNumber: 'I5-890',
      departure: '18:00',
      arrival: '20:15',
      duration: '2h 15m',
      price: 3500,
      baseFare: 3000,
      taxes: 500,
      stops: 0,
      aircraft: 'A320neo',
      departureCode: 'BOM',
      arrivalCode: 'DEL',
      departureTerminal: 'T1',
      arrivalTerminal: 'T3',
      availableSeats: 42,
      features: ['wifi'],
      baggage: {
        cabin: '7 kg',
        checked: '15 kg'
      },
      cancellation: 'Free cancellation till 12 hours',
      meal: 'Meal not included',
      wifi: 'Free WiFi available'
    }
  ]

  const handleSearch = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setBookingStep('search')
    }, 2000)
  }

  const handleFlightSelect = (flight) => {
    setSelectedFlight(flight)
    setBookingStep('booking')
  }

  const handleBookingBack = () => {
    setBookingStep('search')
    setSelectedFlight(null)
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Booking confirmed:', bookingData)
    setBookingStep('confirmation')
    // Here you would typically send the booking data to your backend
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Flight Search Section */}
      {bookingStep === 'search' && (
        <>
          <FlightSearch
            searchData={searchData}
            setSearchData={setSearchData}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <FlightFilters
                filters={filters}
                setFilters={setFilters}
                sortBy={sortBy}
                setSortBy={setSortBy}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
              />

              {/* Flight Results */}
              <FlightResults
                flights={flights}
                filters={filters}
                sortBy={sortBy}
                onSelectFlight={handleFlightSelect}
              />
            </div>
          </div>
        </>
      )}

      {/* Flight Booking Section */}
      {bookingStep === 'booking' && selectedFlight && (
        <div className="py-8">
          <FlightBooking
            selectedFlight={selectedFlight}
            searchData={searchData}
            onBack={handleBookingBack}
            onConfirm={handleBookingConfirm}
          />
        </div>
      )}

      {/* Booking Confirmation */}
      {bookingStep === 'confirmation' && (
        <div className="min-h-screen flex items-center justify-center py-8">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-8">
                Your flight has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">TRP-2024-12345</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Flight</span>
                    <span className="font-semibold">{selectedFlight?.airline} {selectedFlight?.flightNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route</span>
                    <span className="font-semibold">{selectedFlight?.departureCode} → {selectedFlight?.arrivalCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold">15 Dec 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Passengers</span>
                    <span className="font-semibold">{searchData.passengers.adults + searchData.passengers.children + searchData.passengers.infants}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => {
                    setBookingStep('search')
                    setSelectedFlight(null)
                  }}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Another Flight
                </button>
                <button className="bg-white border-2 border-blue-500 text-blue-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-blue-50 shadow-lg hover:shadow-xl">
                  Download Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Flight