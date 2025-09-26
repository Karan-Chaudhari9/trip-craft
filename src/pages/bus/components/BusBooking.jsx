import React, { useState } from 'react'

function BusBooking({ selectedBus, searchData, onBack, onConfirm }) {
  const [bookingStep, setBookingStep] = useState(1) // 1: Passenger Info, 2: Seat Selection, 3: Payment
  const [bookingData, setBookingData] = useState({
    passengerInfo: {
      name: '',
      age: '',
      gender: '',
      phone: '',
      email: ''
    },
    seatSelection: {
      selectedSeats: [],
      pickupPoint: '',
      dropPoint: ''
    },
    paymentMethod: 'card'
  })

  const handleInputChange = (section, field, value) => {
    setBookingData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }))
  }

  const handleSeatToggle = (seatNumber) => {
    setBookingData(prev => ({
      ...prev,
      seatSelection: {
        ...prev.seatSelection,
        selectedSeats: prev.seatSelection.selectedSeats.includes(seatNumber)
          ? prev.seatSelection.selectedSeats.filter(s => s !== seatNumber)
          : [...prev.seatSelection.selectedSeats, seatNumber]
      }
    }))
  }

  const handleNext = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1)
    }
  }

  const handleBack = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1)
    } else {
      onBack()
    }
  }

  const handleSubmit = () => {
    onConfirm({
      ...bookingData,
      bus: selectedBus,
      searchData: searchData
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  // Mock seat layout
  const lowerBerthSeats = Array.from({ length: 16 }, (_, i) => i + 1)
  const upperBerthSeats = Array.from({ length: 14 }, (_, i) => i + 17)

  const pickupPoints = [
    'ISBT Kashmiri Gate (23:20, 08 AUG)',
    'Advant Sector-142 Noida (23:55, 08 AUG)',
    'Zero Point Greater Noida (21:40, 08 AUG)',
    'Delhi Airport (22:15, 08 AUG)'
  ]

  const dropPoints = [
    'Faizalganj (07:30, 09 AUG)',
    'Rama Devi Chowraha (03:45, 09 AUG)',
    'Kanpur Bus Stand (08:00, 09 AUG)',
    'Jhakarkati Bus Stand (07:15, 09 AUG)'
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= bookingStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step < bookingStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Passenger Info</span>
            <span>Seat Selection</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              {/* Step 1: Passenger Information */}
              {bookingStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Passenger Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          value={bookingData.passengerInfo.name}
                          onChange={(e) => handleInputChange('passengerInfo', 'name', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter passenger name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                        <input
                          type="number"
                          value={bookingData.passengerInfo.age}
                          onChange={(e) => handleInputChange('passengerInfo', 'age', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Age"
                          min="1"
                          max="120"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                        <select
                          value={bookingData.passengerInfo.gender}
                          onChange={(e) => handleInputChange('passengerInfo', 'gender', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={bookingData.passengerInfo.phone}
                          onChange={(e) => handleInputChange('passengerInfo', 'phone', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={bookingData.passengerInfo.email}
                        onChange={(e) => handleInputChange('passengerInfo', 'email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Seat Selection */}
              {bookingStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Seats</h2>
                  <div className="space-y-6">
                    {/* Lower Berth */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Lower Berth (16 seats)</h3>
                      <div className="grid grid-cols-8 gap-2">
                        {lowerBerthSeats.map((seat) => (
                          <button
                            key={seat}
                            onClick={() => handleSeatToggle(seat)}
                            className={`p-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                              bookingData.seatSelection.selectedSeats.includes(seat)
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {seat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Upper Berth */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Upper Berth (14 seats)</h3>
                      <div className="grid grid-cols-7 gap-2">
                        {upperBerthSeats.map((seat) => (
                          <button
                            key={seat}
                            onClick={() => handleSeatToggle(seat)}
                            className={`p-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                              bookingData.seatSelection.selectedSeats.includes(seat)
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {seat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Pickup & Drop Points */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Pickup Point</h3>
                        <div className="space-y-2">
                          {pickupPoints.map((point, index) => (
                            <label key={index} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                              <input
                                type="radio"
                                name="pickupPoint"
                                value={point}
                                checked={bookingData.seatSelection.pickupPoint === point}
                                onChange={(e) => handleInputChange('seatSelection', 'pickupPoint', e.target.value)}
                                className="border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-3 text-sm text-gray-700">{point}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Drop Point</h3>
                        <div className="space-y-2">
                          {dropPoints.map((point, index) => (
                            <label key={index} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                              <input
                                type="radio"
                                name="dropPoint"
                                value={point}
                                checked={bookingData.seatSelection.dropPoint === point}
                                onChange={(e) => handleInputChange('seatSelection', 'dropPoint', e.target.value)}
                                className="border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-3 text-sm text-gray-700">{point}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {bookingStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Select Payment Method</label>
                      <div className="space-y-3">
                        {[
                          { value: 'card', label: 'Credit/Debit Cards', icon: 'credit-card', desc: 'Visa, Mastercard, Amex, Rupay and more' },
                          { value: 'upi', label: 'UPI', icon: 'device-phone-mobile', desc: 'Pay directly from your bank account' },
                          { value: 'netbanking', label: 'Net Banking', icon: 'building-library', desc: '40+ Banks Available' },
                          { value: 'emi', label: 'EMI', icon: 'credit-card', desc: 'Credit/Debit Card & Cardless EMI available' },
                          { value: 'giftcard', label: 'Gift Cards & e-wallets', icon: 'gift', desc: 'MMT Gift cards & Amazon Pay' },
                          { value: 'googlepay', label: 'GooglePay', icon: 'device-phone-mobile', desc: 'Pay with GooglePay' }
                        ].map(({ value, label, icon, desc }) => (
                          <label key={value} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={value}
                              checked={bookingData.paymentMethod === value}
                              onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                              className="border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 w-6 h-6">
                              {icon === 'credit-card' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                              )}
                              {icon === 'device-phone-mobile' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                                </svg>
                              )}
                              {icon === 'building-library' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                              )}
                              {icon === 'gift' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                              )}
                            </span>
                            <div className="ml-3 flex-1">
                              <div className="text-sm font-medium text-gray-700">{label}</div>
                              <div className="text-xs text-gray-500">{desc}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
                >
                  {bookingStep === 1 ? 'Back to Results' : 'Previous'}
                </button>
                <button
                  onClick={bookingStep === 3 ? handleSubmit : handleNext}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                >
                  {bookingStep === 3 ? 'Confirm Booking' : 'Next'}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h3>
              
              {/* Bus Details */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <img 
                    src={selectedBus.image} 
                    alt={selectedBus.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedBus.name}</h4>
                    <p className="text-sm text-gray-600">{selectedBus.busType}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    {selectedBus.rating}
                  </span>
                  <span>•</span>
                  <span>{selectedBus.reviews} reviews</span>
                </div>
              </div>

              {/* Trip Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">From:</span>
                  <span className="font-medium">{searchData.from}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium">{searchData.to}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{searchData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Departure:</span>
                  <span className="font-medium">{selectedBus.departure}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Arrival:</span>
                  <span className="font-medium">{selectedBus.arrival}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{selectedBus.duration}</span>
                </div>
              </div>

              {/* Selected Seats */}
              {bookingData.seatSelection.selectedSeats.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Seats</h4>
                  <div className="flex flex-wrap gap-2">
                    {bookingData.seatSelection.selectedSeats.map((seat) => (
                      <span key={seat} className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                        Seat {seat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Base Fare</span>
                    <span>{formatPrice(selectedBus.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span>{formatPrice(selectedBus.price * 0.1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Convenience Fee</span>
                    <span>{formatPrice(50)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-blue-600">{formatPrice(selectedBus.price + (selectedBus.price * 0.1) + 50)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusBooking 