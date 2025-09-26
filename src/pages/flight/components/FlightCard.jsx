import React, { useState } from 'react'

function FlightCard({ flight, onSelect, onCompare, isSelected }) {
  const [showDetails, setShowDetails] = useState(false)
  const [activeTab, setActiveTab] = useState('flight-details')
  const [showFareModal, setShowFareModal] = useState(false)

  const formatPrice = (price) => {
    return `₹${price.toLocaleString()}`
  }

  const getDuration = (duration) => {
    return duration
  }

  const getStopsText = (stops) => {
    if (stops === 0) return 'Non-stop'
    if (stops === 1) return '1 stop'
    return `${stops} stops`
  }

  const handleViewPrices = () => {
    setShowFareModal(true)
  }

  const handleLockPrice = () => {
    console.log('Lock price for flight:', flight.flightNumber)
  }

  const handleViewDetails = () => {
    setShowDetails(!showDetails)
  }

  const handleAddToCompare = () => {
    onCompare(flight)
  }

  const handleBookNow = (fareType) => {
    console.log('Booking flight with fare type:', fareType)
    onSelect(flight)
    setShowFareModal(false)
  }

  const fareOptions = [
    {
      type: 'saver',
      name: 'SAVER',
      price: flight.price,
      originalPrice: flight.price + 200,
      baggage: { cabin: '7 Kgs', checked: '15 Kgs' },
      cancellation: { fee: '₹4,999', time: 'up to 3 hours before departure' },
      dateChange: { fee: '₹2,999', time: 'up to 3 hours before departure' },
      seats: 'Chargeable',
      meals: 'Chargeable',
      benefits: []
    },
    {
      type: 'mmt',
      name: 'FARE BY MAKEMYTRIP',
      price: flight.price - 108,
      originalPrice: flight.price,
      badge: 'MMTSPECIAL',
      baggage: { cabin: '7 Kgs', checked: '15 Kgs' },
      cancellation: { fee: '₹4,999', time: 'up to 3 hours before departure' },
      dateChange: { fee: 'Free', time: 'up to 3 hours before departure' },
      seats: 'Chargeable',
      meals: 'Chargeable',
      benefits: ['Free Date Change']
    },
    {
      type: 'flexi',
      name: 'FLEXI PLUS',
      price: flight.price + 158,
      originalPrice: flight.price + 200,
      baggage: { cabin: '7 Kgs', checked: '15 Kgs' },
      cancellation: { fee: '₹3,499', time: 'up to 4 hours before departure' },
      dateChange: { fee: '₹999', time: 'up to 4 hours before departure' },
      seats: 'Free',
      meals: 'Complimentary',
      benefits: ['Free Seats', 'Complimentary Meals']
    },
    {
      type: 'super',
      name: 'SUPER',
      price: flight.price + 1600,
      originalPrice: flight.price + 1800,
      baggage: { cabin: '7 Kgs', checked: '20 Kgs' },
      cancellation: { fee: '₹2,999', time: 'up to 6 hours before departure' },
      dateChange: { fee: '₹499', time: 'up to 6 hours before departure' },
      seats: 'Free',
      meals: 'Complimentary',
      benefits: ['Free Seats', 'Complimentary Meals', 'Priority Check-in']
    }
  ]

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-all duration-300">
        {/* Promotional Banner */}
        {flight.features.includes('visa') && (
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-medium px-3 py-1 rounded-t-lg -mt-4 -mx-4 sm:-mx-6 mb-4">
            Free Seat with VISA Card*
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Flight Details */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              {/* Airline Info */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">
                    {flight.airline.substring(0, 2).toUpperCase()}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{flight.airline}</div>
                  <div className="text-sm text-gray-600">{flight.flightNumber}</div>
                </div>
              </div>

              {/* Price */}
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{formatPrice(flight.price)}</div>
                <div className="text-xs text-gray-500">per passenger</div>
              </div>
            </div>

            {/* Flight Route */}
            <div className="flex items-center justify-between mb-4">
              {/* Departure */}
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{flight.departure}</div>
                <div className="text-sm text-gray-600">{flight.departureCode}</div>
                <div className="text-xs text-gray-500">Terminal {flight.departureTerminal}</div>
              </div>

              {/* Flight Path */}
              <div className="flex-1 mx-4">
                <div className="flex items-center justify-center">
                  <div className="flex-1 h-0.5 bg-gray-300"></div>
                  <div className="w-3 h-3 bg-blue-500 rounded-full mx-2"></div>
                  <div className="flex-1 h-0.5 bg-gray-300"></div>
                </div>
                <div className="text-center mt-2">
                  <div className="text-sm font-medium text-gray-700">{getDuration(flight.duration)}</div>
                  <div className="text-xs text-gray-500">{getStopsText(flight.stops)}</div>
                </div>
              </div>

              {/* Arrival */}
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{flight.arrival}</div>
                <div className="text-sm text-gray-600">{flight.arrivalCode}</div>
                <div className="text-xs text-gray-500">Terminal {flight.arrivalTerminal}</div>
              </div>
            </div>

            {/* Flight Features */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Aircraft */}
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <span className="text-sm text-gray-600">{flight.aircraft}</span>
                </div>

                {/* Baggage */}
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <span className="text-sm text-gray-600">{flight.baggage.cabin} cabin</span>
                </div>

                {/* WiFi */}
                {flight.features.includes('wifi') && (
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                    </svg>
                    <span className="text-sm text-gray-600">WiFi</span>
                  </div>
                )}
              </div>

              {/* Compare Button */}
              <button
                onClick={handleAddToCompare}
                className={`text-sm font-medium transition-all duration-200 ${
                  isSelected 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-blue-600'
                }`}
              >
                {isSelected ? 'Remove from compare' : 'Add to compare +'}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col space-y-3 lg:w-48">
            <button
              onClick={handleViewPrices}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200"
            >
              VIEW PRICES
            </button>

            {/* Promotional Text */}
            {flight.features.includes('mmt') && (
              <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                • Get FLAT ₹157 OFF using MMTSUPER | Upto 12% OFF on HDFC credit cards using HDFCDEALS
              </div>
            )}

            {/* Lock Price */}
            <button 
              onClick={handleLockPrice}
              className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium transition-all duration-200"
            >
              Lock this price starting from ₹355 →
            </button>

            {/* View Details */}
            <button 
              onClick={handleViewDetails}
              className="w-full text-gray-600 hover:text-gray-700 text-sm transition-all duration-200"
            >
              {showDetails ? 'Hide Flight Details' : 'View Flight Details'}
            </button>
          </div>
        </div>

        {/* Expandable Details Section */}
        {showDetails && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            {/* Navigation Tabs */}
            <div className="flex space-x-6 mb-4">
              {[
                { id: 'flight-details', label: 'FLIGHT DETAILS' },
                { id: 'fare-summary', label: 'FARE SUMMARY' },
                { id: 'cancellation', label: 'CANCELLATION' },
                { id: 'date-change', label: 'DATE CHANGE' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'text-blue-600 border-b-2 border-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gray-50 rounded-lg p-4">
              {activeTab === 'flight-details' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{flight.departureCode} to {flight.arrivalCode}, 7 Aug</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-sm text-gray-600">{flight.airline} {flight.flightNumber}</span>
                        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">{flight.aircraft}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Departure</h5>
                      <div className="space-y-1 text-sm">
                        <div className="font-medium">{flight.departure}</div>
                        <div className="text-gray-600">Thu, 7 Aug 25</div>
                        <div className="text-gray-600">Terminal {flight.departureTerminal}</div>
                        <div className="text-gray-600">{flight.departureCode}, India</div>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Arrival</h5>
                      <div className="space-y-1 text-sm">
                        <div className="font-medium">{flight.arrival}</div>
                        <div className="text-gray-600">Thu, 7 Aug 25</div>
                        <div className="text-gray-600">Terminal {flight.arrivalTerminal}</div>
                        <div className="text-gray-600">{flight.arrivalCode}, India</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h5 className="font-medium text-gray-900 mb-2">Baggage Allowance</h5>
                    <div className="space-y-1 text-sm">
                      <div>Check-in: {flight.baggage.checked} Kgs (1 piece only)</div>
                      <div>Cabin: {flight.baggage.cabin} Kgs (1 piece only)</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'fare-summary' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Fare Breakdown</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Base Fare</span>
                      <span>₹5,902</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes and Surcharges</span>
                      <span>₹788</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Services</span>
                      <span>₹99</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Discounts</span>
                      <span>-₹207</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total Amount</span>
                        <span>₹6,582</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'cancellation' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Cancellation Policy</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Cancellation Fee</span>
                      <span>₹4,999</span>
                    </div>
                    <div className="text-gray-600">
                      Cancellation allowed up to 3 hours before departure
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'date-change' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Date Change Policy</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Date Change Fee</span>
                      <span>₹2,999</span>
                    </div>
                    <div className="text-gray-600">
                      Date change allowed up to 3 hours before departure
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Fare Options Modal */}
      {showFareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  6 FARE OPTIONS available for your trip
                </h3>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                  <span>{flight.departureCode} → {flight.arrivalCode}</span>
                  <span>{flight.airline}</span>
                  <span>Thu, 7 Aug 25</span>
                  <span>{flight.departure} - {flight.arrival}</span>
                </div>
              </div>
              <button
                onClick={() => setShowFareModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Fare Options */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {fareOptions.map((option, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    {/* Fare Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{option.name}</h4>
                        {option.badge && (
                          <span className="inline-block bg-black text-orange-400 text-xs px-2 py-1 rounded mt-1">
                            {option.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          ₹{option.price.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">per adult</div>
                      </div>
                    </div>

                    {/* Baggage */}
                    <div className="mb-3">
                      <div className="text-sm font-medium text-gray-900 mb-1">Baggage</div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div>✓ {option.baggage.cabin} Cabin Baggage</div>
                        <div>✓ {option.baggage.checked} Check-in Baggage</div>
                      </div>
                    </div>

                    {/* Flexibility */}
                    <div className="mb-3">
                      <div className="text-sm font-medium text-gray-900 mb-1">Flexibility</div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div>Cancellation fee starts at {option.cancellation.fee}</div>
                        <div>({option.cancellation.time})</div>
                        <div>Date Change fee starts at {option.dateChange.fee}</div>
                        <div>({option.dateChange.time})</div>
                      </div>
                    </div>

                    {/* Seats, Meals & More */}
                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-900 mb-1">Seats, Meals & More</div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div className={option.seats === 'Free' ? 'text-green-600' : 'text-orange-600'}>
                          {option.seats === 'Free' ? '✓' : '●'} {option.seats} Seats
                        </div>
                        <div className={option.meals === 'Complimentary' ? 'text-green-600' : 'text-orange-600'}>
                          {option.meals === 'Complimentary' ? '✓' : '●'} {option.meals} Meals
                        </div>
                      </div>
                    </div>

                    {/* Benefits */}
                    {option.benefits.length > 0 && (
                      <div className="mb-4 p-2 bg-yellow-50 rounded">
                        <div className="text-xs font-medium text-gray-900 mb-1">
                          BENEFITS WORTH ₹2,999 INCLUDED
                        </div>
                        {option.benefits.map((benefit, idx) => (
                          <div key={idx} className="text-xs text-gray-600 flex items-center">
                            <svg className="w-3 h-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {benefit}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <button
                        onClick={() => handleBookNow(option.type)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded font-medium transition-all duration-200"
                      >
                        BOOK NOW
                      </button>
                      <button className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 px-4 rounded font-medium transition-all duration-200">
                        LOCK NOW
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promotional Banner */}
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <div className="text-sm text-gray-900">
                  Get FLAT ₹157 OFF using MMTSUPER | Upto 12% OFF on HDFC credit cards using HDFCDEALS
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default FlightCard 