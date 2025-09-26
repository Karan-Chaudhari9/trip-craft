import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import TrainSearch from './components/TrainSearch'
import TrainFilters from './components/TrainFilters'
import TrainResults from './components/TrainResults'
import TrainBooking from './components/TrainBooking'

function Train() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    from: searchParams.get('from') || 'Mumbai',
    to: searchParams.get('to') || 'Delhi',
    date: searchParams.get('date') || '2024-12-15',
    class: searchParams.get('class') || 'All Classes'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    trainTypes: [],
    classes: [],
    departureTime: 'all',
    arrivalTime: 'all',
    quota: 'all'
  })

  const [sortBy, setSortBy] = useState('departure')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedTrain, setSelectedTrain] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'booking', 'confirmation'

  // Enhanced train data with better images and details
  const [trains, setTrains] = useState([
    {
      id: 1,
      name: 'Rajdhani Express',
      number: '12951',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '16:55',
      arrival: '08:15',
      duration: '15h 20m',
      price: 2500,
      originalPrice: 3000,
      discount: 17,
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=400&h=300&fit=crop',
      classes: ['1A', '2A', '3A', 'SL'],
      availableClasses: ['2A', '3A', 'SL'],
      trainType: 'Rajdhani',
      platform: '5',
      status: 'On Time',
      amenities: ['Food', 'AC', 'WiFi', 'Power Outlet'],
      quota: 'General',
      runningDays: ['Mon', 'Wed', 'Fri', 'Sun'],
      reviews: 1247,
      reviewScore: 4.5
    },
    {
      id: 2,
      name: 'Duronto Express',
      number: '12213',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '23:00',
      arrival: '16:30',
      duration: '17h 30m',
      price: 1800,
      originalPrice: 2200,
      discount: 18,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      classes: ['1A', '2A', '3A', 'SL'],
      availableClasses: ['3A', 'SL'],
      trainType: 'Duronto',
      platform: '3',
      status: 'On Time',
      amenities: ['Food', 'AC', 'WiFi'],
      quota: 'General',
      runningDays: ['Tue', 'Thu', 'Sat'],
      reviews: 892,
      reviewScore: 4.3
    },
    {
      id: 3,
      name: 'Shatabdi Express',
      number: '12009',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '06:00',
      arrival: '22:45',
      duration: '16h 45m',
      price: 3200,
      originalPrice: 3800,
      discount: 16,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
      classes: ['CC', '2S'],
      availableClasses: ['CC', '2S'],
      trainType: 'Shatabdi',
      platform: '1',
      status: 'On Time',
      amenities: ['Food', 'AC', 'WiFi', 'Power Outlet'],
      quota: 'General',
      runningDays: ['Daily'],
      reviews: 567,
      reviewScore: 4.7
    },
    {
      id: 4,
      name: 'Garib Rath Express',
      number: '12213',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '14:30',
      arrival: '06:15',
      duration: '15h 45m',
      price: 1500,
      originalPrice: 2000,
      discount: 25,
      image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=400&h=300&fit=crop',
      classes: ['3A', 'SL'],
      availableClasses: ['3A', 'SL'],
      trainType: 'Garib Rath',
      platform: '7',
      status: 'On Time',
      amenities: ['AC', 'WiFi'],
      quota: 'General',
      runningDays: ['Mon', 'Wed', 'Fri'],
      reviews: 445,
      reviewScore: 4.2
    },
    {
      id: 5,
      name: 'Vande Bharat Express',
      number: '20901',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '08:00',
      arrival: '20:30',
      duration: '12h 30m',
      price: 4500,
      originalPrice: 5000,
      discount: 10,
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=400&h=300&fit=crop',
      classes: ['CC', 'EC'],
      availableClasses: ['CC', 'EC'],
      trainType: 'Vande Bharat',
      platform: '2',
      status: 'On Time',
      amenities: ['Food', 'AC', 'WiFi', 'Power Outlet', 'Premium Service'],
      quota: 'General',
      runningDays: ['Daily'],
      reviews: 234,
      reviewScore: 4.9
    },
    {
      id: 6,
      name: 'Special Express',
      number: '12345',
      from: 'Mumbai',
      to: 'Delhi',
      departure: '12:00',
      arrival: '04:30',
      duration: '16h 30m',
      price: 2200,
      originalPrice: 2800,
      discount: 21,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      classes: ['2A', '3A', 'SL'],
      availableClasses: ['2A', '3A', 'SL'],
      trainType: 'Special',
      platform: '4',
      status: 'On Time',
      amenities: ['Food', 'AC', 'WiFi'],
      quota: 'General',
      runningDays: ['Tue', 'Thu', 'Sat'],
      reviews: 678,
      reviewScore: 4.4
    }
  ])

  const handleSearch = () => {
    setIsLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      // Update URL with search parameters
      const params = new URLSearchParams()
      Object.entries(searchData).forEach(([key, value]) => {
        if (value) params.set(key, value)
      })
      setSearchParams(params)
      setIsLoading(false)
    }, 1000)
  }

  const handleTrainSelect = (train) => {
    setSelectedTrain(train)
    setBookingStep('booking')
  }

  const handleBookingBack = () => {
    if (bookingStep === 'booking') {
      setBookingStep('search')
      setSelectedTrain(null)
    } else if (bookingStep === 'confirmation') {
      setBookingStep('booking')
    }
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Booking confirmed:', bookingData)
    setBookingStep('confirmation')
    // Here you would typically send the booking data to your backend
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Train Search Section */}
      {bookingStep === 'search' && (
        <>
          <TrainSearch
            searchData={searchData}
            setSearchData={setSearchData}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <TrainFilters
                filters={filters}
                setFilters={setFilters}
                sortBy={sortBy}
                setSortBy={setSortBy}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
              />

              {/* Train Results */}
              <TrainResults
                trains={trains}
                filters={filters}
                sortBy={sortBy}
                onSelectTrain={handleTrainSelect}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
              />
            </div>
          </div>
        </>
      )}

      {/* Train Booking Section */}
      {bookingStep === 'booking' && selectedTrain && (
        <TrainBooking
          selectedTrain={selectedTrain}
          searchData={searchData}
          onBack={handleBookingBack}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* Booking Confirmation Section */}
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
                Your train ticket has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">TRP-2024-67890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Train</span>
                    <span className="font-semibold">{selectedTrain?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Train Number</span>
                    <span className="font-semibold">#{selectedTrain?.number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Journey Date</span>
                    <span className="font-semibold">15 Dec 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Departure</span>
                    <span className="font-semibold">{selectedTrain?.departure}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => {
                    setBookingStep('search')
                    setSelectedTrain(null)
                  }}
                  className="bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Another Train
                </button>
                <button className="bg-white border-2 border-blue-400 text-blue-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-blue-50 shadow-lg hover:shadow-xl">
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

export default Train 