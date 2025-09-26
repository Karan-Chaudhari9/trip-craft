import React, { useState } from 'react'

function FlightBooking({ selectedFlight, searchData, onBack, onConfirm }) {
  const [bookingStep, setBookingStep] = useState(1)
  const [passengers, setPassengers] = useState([])
  const [contactDetails, setContactDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'India'
  })
  const [paymentMethod, setPaymentMethod] = useState('card')

  // Initialize passengers based on search data
  React.useEffect(() => {
    const totalPassengers = searchData.passengers.adults + searchData.passengers.children + searchData.passengers.infants
    const newPassengers = []
    
    for (let i = 0; i < totalPassengers; i++) {
      let passengerType = 'adult'
      if (i >= searchData.passengers.adults) {
        if (i < searchData.passengers.adults + searchData.passengers.children) {
          passengerType = 'child'
        } else {
          passengerType = 'infant'
        }
      }
      
      newPassengers.push({
        id: i + 1,
        type: passengerType,
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        passport: '',
        nationality: 'India',
        seatPreference: 'window',
        mealPreference: 'standard'
      })
    }
    
    setPassengers(newPassengers)
  }, [searchData.passengers])

  const handlePassengerChange = (passengerId, field, value) => {
    setPassengers(prev => prev.map(passenger => 
      passenger.id === passengerId ? { ...passenger, [field]: value } : passenger
    ))
  }

  const handleContactChange = (field, value) => {
    setContactDetails(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    if (bookingStep < 4) {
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

  const handleConfirm = () => {
    onConfirm({
      flight: selectedFlight,
      passengers,
      contact: contactDetails,
      paymentMethod
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const totalPrice = selectedFlight.price * (searchData.passengers.adults + searchData.passengers.children + searchData.passengers.infants)

  const getPassengerTypeLabel = (type) => {
    switch (type) {
      case 'adult': return 'Adult'
      case 'child': return 'Child'
      case 'infant': return 'Infant'
      default: return 'Passenger'
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { step: 1, title: 'Flight Details', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            ) },
            { step: 2, title: 'Passenger Details', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            ) },
            { step: 3, title: 'Contact Info', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            ) },
            { step: 4, title: 'Payment', icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            ) }
          ].map((item, index) => (
            <div key={item.step} className="flex items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                bookingStep >= item.step 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {item.step}
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-900">{item.title}</div>
                <div className="text-blue-500">{item.icon}</div>
              </div>
              {index < 3 && (
                <div className={`w-16 h-1 mx-4 transition-all duration-300 ${
                  bookingStep > item.step ? 'bg-blue-500' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Booking Content */}
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Step 1: Flight Details */}
        {bookingStep === 1 && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Flight Details</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                      <img src={selectedFlight.logo} alt={selectedFlight.airline} className="w-12 h-12 object-contain" />
                  <div>
                        <h3 className="font-semibold text-gray-900">{selectedFlight.airline}</h3>
                    <p className="text-sm text-gray-600">{selectedFlight.flightNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">{formatPrice(selectedFlight.price)}</p>
                      <p className="text-sm text-gray-500">per passenger</p>
                </div>
              </div>

                  <div className="flex items-center justify-between mb-4">
                <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{selectedFlight.departure}</p>
                      <p className="text-sm text-gray-600">{selectedFlight.departureCode}</p>
                      <p className="text-xs text-gray-500">Terminal {selectedFlight.departureTerminal}</p>
                </div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center justify-center">
                        <div className="w-16 h-0.5 bg-gray-300"></div>
                        <div className="w-3 h-3 bg-blue-500 rounded-full mx-2"></div>
                        <div className="w-16 h-0.5 bg-gray-300"></div>
                      </div>
                      <p className="text-center text-sm text-gray-600 mt-2">{selectedFlight.duration}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{selectedFlight.arrival}</p>
                      <p className="text-sm text-gray-600">{selectedFlight.arrivalCode}</p>
                      <p className="text-xs text-gray-500">Terminal {selectedFlight.arrivalTerminal}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Aircraft</p>
                      <p className="font-medium">{selectedFlight.aircraft}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Stops</p>
                      <p className="font-medium">{selectedFlight.stops === 0 ? 'Direct' : `${selectedFlight.stops} stop`}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Baggage</p>
                      <p className="font-medium">{selectedFlight.baggage.cabin} cabin, {selectedFlight.baggage.checked} checked</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Meal</p>
                      <p className="font-medium">{selectedFlight.meal}</p>
                    </div>
                </div>
              </div>
            </div>

              <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Fare Breakdown</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base Fare</span>
                      <span className="font-medium">{formatPrice(selectedFlight.baseFare)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes & Fees</span>
                      <span className="font-medium">{formatPrice(selectedFlight.taxes)}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-semibold text-gray-900">Total per passenger</span>
                      <span className="font-bold text-blue-600">{formatPrice(selectedFlight.price)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                      <span className="font-semibold text-gray-900">Total Amount</span>
                      <span className="font-bold text-2xl text-blue-600">{formatPrice(totalPrice)}</span>
                    </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Passenger Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Adults ({searchData.passengers.adults})</span>
                      <span className="font-medium">{formatPrice(selectedFlight.price * searchData.passengers.adults)}</span>
                    </div>
                    {searchData.passengers.children > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Children ({searchData.passengers.children})</span>
                        <span className="font-medium">{formatPrice(selectedFlight.price * searchData.passengers.children)}</span>
                      </div>
                    )}
                    {searchData.passengers.infants > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Infants ({searchData.passengers.infants})</span>
                        <span className="font-medium">{formatPrice(selectedFlight.price * searchData.passengers.infants)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Passenger Details */}
        {bookingStep === 2 && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Passenger Details</h2>
            <div className="space-y-6">
              {passengers.map((passenger, index) => (
                <div key={passenger.id} className="bg-gray-50 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {getPassengerTypeLabel(passenger.type)} {index + 1}
                    </h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {passenger.type.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input
                        type="text"
                        value={passenger.firstName}
                        onChange={(e) => handlePassengerChange(passenger.id, 'firstName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        value={passenger.lastName}
                        onChange={(e) => handlePassengerChange(passenger.id, 'lastName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter last name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                      <input
                        type="date"
                        value={passenger.dateOfBirth}
                        onChange={(e) => handlePassengerChange(passenger.id, 'dateOfBirth', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Passport Number</label>
                      <input
                        type="text"
                        value={passenger.passport}
                        onChange={(e) => handlePassengerChange(passenger.id, 'passport', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter passport number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nationality</label>
                      <select
                        value={passenger.nationality}
                        onChange={(e) => handlePassengerChange(passenger.id, 'nationality', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Seat Preference</label>
                      <select
                        value={passenger.seatPreference}
                        onChange={(e) => handlePassengerChange(passenger.id, 'seatPreference', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="window">Window</option>
                        <option value="aisle">Aisle</option>
                        <option value="middle">Middle</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Contact Information */}
        {bookingStep === 3 && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  value={contactDetails.firstName}
                  onChange={(e) => handleContactChange('firstName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  value={contactDetails.lastName}
                  onChange={(e) => handleContactChange('lastName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={contactDetails.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={contactDetails.phone}
                  onChange={(e) => handleContactChange('phone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter phone number"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <input
                  type="text"
                  value={contactDetails.address}
                  onChange={(e) => handleContactChange('address', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  type="text"
                  value={contactDetails.city}
                  onChange={(e) => handleContactChange('city', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter city"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <select
                  value={contactDetails.country}
                  onChange={(e) => handleContactChange('country', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {bookingStep === 4 && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Select Payment Method</h4>
              <div className="space-y-4">
                    {[
                      { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                      { id: 'upi', label: 'UPI', icon: '📱' },
                      { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
                      { id: 'wallet', label: 'Digital Wallet', icon: '👛' }
                    ].map((method) => (
                      <label key={method.id} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                          value={method.id}
                          checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-2xl">{method.icon}</span>
                        <span className="text-sm text-gray-700">{method.label}</span>
                </label>
                    ))}
                  </div>
                  </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Booking Summary</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Flight</span>
                    <span className="font-medium">{selectedFlight.airline} {selectedFlight.flightNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route</span>
                    <span className="font-medium">{selectedFlight.departureCode} → {selectedFlight.arrivalCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-medium">15 Dec 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Passengers</span>
                    <span className="font-medium">{passengers.length}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-semibold text-gray-900">Total Amount</span>
                    <span className="font-bold text-blue-600">{formatPrice(totalPrice)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="border-t border-gray-100 p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium transition-all duration-300 hover:bg-gray-100"
            >
              {bookingStep === 1 ? 'Back to Search' : 'Previous'}
            </button>
              <button
              onClick={bookingStep === 4 ? handleConfirm : handleNext}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-300 transform hover:scale-105"
            >
              {bookingStep === 4 ? 'Confirm Booking' : 'Next'}
              </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightBooking 