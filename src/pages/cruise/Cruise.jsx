import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CruiseSearch from './components/CruiseSearch'
import CruiseResults from './components/CruiseResults'
import CruiseDetails from './components/CruiseDetails'
import CruiseBooking from './components/CruiseBooking'
import CruiseReview from './components/CruiseReview'

function Cruise() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [bookingStep, setBookingStep] = useState('search') // search, results, details, booking, review, confirmation
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCruise, setSelectedCruise] = useState(null)
  const [bookingData, setBookingData] = useState({})

  const [searchData, setSearchData] = useState({
    destination: searchParams.get('destination') || '',
    sailingDates: searchParams.get('date') || searchParams.get('sailingDates') || '',
    cruiseLine: searchParams.get('cruiseLine') || '',
    departurePort: searchParams.get('departure') || searchParams.get('departurePort') || '',
    passengers: searchParams.get('passengers') || '2',
    cabinType: searchParams.get('cabinType') || '',
    duration: searchParams.get('duration') || ''
  })

  const [cruises, setCruises] = useState([
    {
      id: 1,
      name: 'Disney Wonder',
      cruiseLine: 'Disney Cruise Line',
      destination: 'Australia',
      departurePort: 'Melbourne',
      arrivalPort: 'Melbourne',
      duration: '4 Nights',
      sailingDates: ['Nov 2, 2025', 'Nov 9, 2025', 'Nov 16, 2025'],
      price: {
        inside: 93003,
        outside: 101944,
        balcony: 123552,
        suite: 207003
      },
      rating: 4.8,
      reviews: 1247,
      shipImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      routeImage: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      itinerary: [
        { day: 1, port: 'MELBOURNE', time: 'Depart 05:00 PM', boardTime: '04:00 PM' },
        { day: 2, port: 'At Sea', time: 'Full Day', boardTime: '' },
        { day: 3, port: 'HOBART', time: '08:00 AM To 06:15 PM', boardTime: '06:00 PM' },
        { day: 4, port: 'At Sea', time: 'Full Day', boardTime: '' },
        { day: 5, port: 'MELBOURNE', time: 'Disembark 08:00 AM', boardTime: '' }
      ],
      shipHighlights: [
        'Deck Parties - Sing and dance during open-air, music extravaganzas',
        'Catch the latest Disney motion pictures, some in digital 3D inside the Buena Vista Theatre',
        'Indulge in a rich selection of therapies specifically designed to soothe and invigorate',
        'Get Ready for a Rollicking Good Time at D Lounge, perfect place to gather',
        'Treat yourself with amid fanciful restaurants, savor gourmet dining, bountiful buffets and casual bites',
        'Stay shipshape and lose yourself to sweeping ocean views at the full-service fitness center'
      ],
      activities: [
        { category: 'Onboard Activities', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Luxuriate in some relaxing alone time at this refuge expressly for Guests 18 and over.' },
        { category: 'Outdoor Activities', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'The Wide World of Sports Deck is the ideal spot for a pick-up game, ping-pong match, or enjoying breathtaking ocean views.' },
        { category: 'Kids & Teens', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Kids can romp, rest and do everything in between at this internationally themed childcare center.' },
        { category: 'Wellness', image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Stay shipshape and lose yourself to sweeping ocean views at the full-service fitness center.' },
        { category: 'Shopping', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Discover unique souvenirs and luxury items at our onboard boutiques.' }
      ],
      cabinTypes: [
        {
          type: 'Inside',
          description: 'Cozy interior stateroom with all the comforts of home',
          price: 93003,
          features: ['Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Outside',
          description: 'Ocean view stateroom with window to the sea',
          price: 101944,
          features: ['Ocean view window', 'Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Balcony',
          description: 'Private balcony with stunning ocean views',
          price: 123552,
          features: ['Private balcony', 'Ocean view', 'Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Suite',
          description: 'Luxury suite with premium amenities and extra space',
          price: 207003,
          features: ['Large private balcony', 'Separate living area', 'Premium bedding', 'Concierge service', 'Priority boarding', 'Exclusive dining access']
        }
      ]
    },
    {
      id: 2,
      name: 'Royal Caribbean Harmony',
      cruiseLine: 'Royal Caribbean',
      destination: 'Caribbean',
      departurePort: 'Miami',
      arrivalPort: 'Miami',
      duration: '7 Nights',
      sailingDates: ['Dec 15, 2025', 'Dec 22, 2025', 'Dec 29, 2025'],
      price: {
        inside: 85000,
        outside: 95000,
        balcony: 115000,
        suite: 180000
      },
      rating: 4.6,
      reviews: 892,
      shipImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      routeImage: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      itinerary: [
        { day: 1, port: 'MIAMI', time: 'Depart 04:00 PM', boardTime: '03:00 PM' },
        { day: 2, port: 'At Sea', time: 'Full Day', boardTime: '' },
        { day: 3, port: 'COZUMEL', time: '08:00 AM To 06:00 PM', boardTime: '05:00 PM' },
        { day: 4, port: 'GEORGE TOWN', time: '08:00 AM To 05:00 PM', boardTime: '04:00 PM' },
        { day: 5, port: 'At Sea', time: 'Full Day', boardTime: '' },
        { day: 6, port: 'NASSAU', time: '08:00 AM To 05:00 PM', boardTime: '04:00 PM' },
        { day: 7, port: 'At Sea', time: 'Full Day', boardTime: '' },
        { day: 8, port: 'MIAMI', time: 'Disembark 08:00 AM', boardTime: '' }
      ],
      shipHighlights: [
        'FlowRider surf simulator for endless wave riding',
        'Ultimate Abyss - the tallest slide at sea',
        'Central Park with live trees and plants',
        'AquaTheater with high-diving performances',
        'Broadway-style entertainment',
        'Multiple specialty restaurants'
      ],
      activities: [
        { category: 'Onboard Activities', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Experience the thrill of surfing on the FlowRider surf simulator.' },
        { category: 'Outdoor Activities', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Take on the Ultimate Abyss, the tallest slide at sea.' },
        { category: 'Kids & Teens', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Adventure Ocean provides age-appropriate activities for kids and teens.' },
        { category: 'Wellness', image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Vitality Spa offers a range of treatments and fitness classes.' },
        { category: 'Shopping', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Royal Promenade features duty-free shopping and boutiques.' }
      ],
      cabinTypes: [
        {
          type: 'Inside',
          description: 'Comfortable interior stateroom',
          price: 85000,
          features: ['Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Outside',
          description: 'Ocean view stateroom',
          price: 95000,
          features: ['Ocean view window', 'Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Balcony',
          description: 'Private balcony stateroom',
          price: 115000,
          features: ['Private balcony', 'Ocean view', 'Comfortable bedding', 'Private bathroom', 'TV and phone', 'Daily housekeeping']
        },
        {
          type: 'Suite',
          description: 'Luxury suite with premium amenities',
          price: 180000,
          features: ['Large private balcony', 'Separate living area', 'Premium bedding', 'Concierge service', 'Priority boarding', 'Exclusive dining access']
        }
      ]
    }
  ])

  const [filteredCruises, setFilteredCruises] = useState(cruises)

  const handleSearch = () => {
    setIsLoading(true)
    setTimeout(() => {
      const params = new URLSearchParams()
      Object.entries(searchData).forEach(([key, value]) => {
        if (value) params.set(key, value)
      })
      setSearchParams(params)
      setBookingStep('results')
      setIsLoading(false)
    }, 1000)
  }

  const handleCruiseSelect = (cruise) => {
    setSelectedCruise(cruise)
    setBookingStep('details')
  }

  const handleBookNow = (cabinType) => {
    setBookingData(prev => ({
      ...prev,
      selectedCabin: cabinType,
      cruise: selectedCruise
    }))
    setBookingStep('booking')
  }

  const handleBookingSubmit = (bookingFormData) => {
    setBookingData(prev => ({
      ...prev,
      ...bookingFormData
    }))
    setBookingStep('review')
  }

  const handleReviewSubmit = () => {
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
      {/* Cruise Search Section */}
      {bookingStep === 'search' && (
        <>
          <CruiseSearch 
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
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
                  <div className="space-y-4">
                    {/* Price Range */}
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Price Range</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="range"
                          min="0"
                          max="200000"
                          className="w-full"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>₹0</span>
                        <span>₹2,00,000</span>
                      </div>
                    </div>

                    {/* Cruise Lines */}
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Cruise Lines</label>
                      <div className="space-y-2">
                        {['Disney Cruise Line', 'Royal Caribbean', 'Norwegian Cruise Line', 'Carnival Cruise Line'].map((line) => (
                          <label key={line} className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            <span className="ml-2 text-sm text-gray-700">{line}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Duration</label>
                      <div className="space-y-2">
                        {['3-5 Days', '7-10 Days', '14 Days', '21 Days'].map((duration) => (
                          <label key={duration} className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            <span className="ml-2 text-sm text-gray-700">{duration}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cruise Results */}
              <div className="lg:w-3/4">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Available Cruises</h2>
                  <div className="flex items-center space-x-4">
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                      <option>Sort by: Price</option>
                      <option>Sort by: Duration</option>
                      <option>Sort by: Rating</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-6">
                  {cruises.map((cruise) => (
                    <div key={cruise.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img 
                            src={cruise.shipImage} 
                            alt={cruise.name}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{cruise.name}</h3>
                              <p className="text-gray-600 mb-2">{cruise.cruiseLine}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>{cruise.departurePort} → {cruise.arrivalPort}</span>
                                <span>{cruise.duration}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-600">
                                {formatPrice(cruise.price.inside)}
                              </div>
                              <div className="text-sm text-gray-500">per person</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                <span className="text-yellow-400">★</span>
                                <span className="ml-1 text-sm text-gray-600">{cruise.rating}</span>
                              </div>
                              <span className="text-sm text-gray-500">({cruise.reviews} reviews)</span>
                            </div>
                            <button 
                              onClick={() => handleCruiseSelect(cruise)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                            >
                              View Details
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

      {/* Cruise Details Section */}
      {bookingStep === 'details' && selectedCruise && (
        <CruiseDetails 
          cruise={selectedCruise}
          onBookNow={handleBookNow}
          formatPrice={formatPrice}
          onBack={() => setBookingStep('search')}
        />
      )}

      {/* Cruise Booking Section */}
      {bookingStep === 'booking' && (
        <CruiseBooking 
          bookingData={bookingData}
          onSubmit={handleBookingSubmit}
          onBack={() => setBookingStep('details')}
        />
      )}

      {/* Cruise Review Section */}
      {bookingStep === 'review' && (
        <CruiseReview 
          bookingData={bookingData}
          onSubmit={handleReviewSubmit}
          onBack={() => setBookingStep('booking')}
          formatPrice={formatPrice}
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
                Your cruise has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">CR{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cruise</span>
                    <span className="font-semibold">{selectedCruise?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Departure</span>
                    <span className="font-semibold">{searchData.departurePort}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setBookingStep('search')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl transition-colors duration-200"
              >
                Book Another Cruise
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cruise 