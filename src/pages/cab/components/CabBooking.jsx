import React, { useState } from 'react'

function CabBooking({ selectedCab, searchData, onBack, onConfirm }) {
  const [bookingStep, setBookingStep] = useState(1) // 1: Guest Info, 2: Contact Details, 3: Payment
  const [bookingData, setBookingData] = useState({
    guestInfo: {
      name: '',
      phone: '',
      email: ''
    },
    contactInfo: {
      pickupAddress: '',
      dropoffAddress: '',
      specialInstructions: ''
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
      cab: selectedCab,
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span>Guest Information</span>
            <span>Contact Details</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              {/* Step 1: Guest Information */}
              {bookingStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Guest Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={bookingData.guestInfo.name}
                        onChange={(e) => handleInputChange('guestInfo', 'name', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={bookingData.guestInfo.phone}
                        onChange={(e) => handleInputChange('guestInfo', 'phone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={bookingData.guestInfo.email}
                        onChange={(e) => handleInputChange('guestInfo', 'email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Contact Details */}
              {bookingStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Details</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Address</label>
                      <textarea
                        value={bookingData.contactInfo.pickupAddress}
                        onChange={(e) => handleInputChange('contactInfo', 'pickupAddress', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="3"
                        placeholder="Enter detailed pickup address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Dropoff Address</label>
                      <textarea
                        value={bookingData.contactInfo.dropoffAddress}
                        onChange={(e) => handleInputChange('contactInfo', 'dropoffAddress', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="3"
                        placeholder="Enter detailed dropoff address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
                      <textarea
                        value={bookingData.contactInfo.specialInstructions}
                        onChange={(e) => handleInputChange('contactInfo', 'specialInstructions', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="2"
                        placeholder="Any special instructions for the driver"
                      />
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
                          { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
                          { value: 'upi', label: 'UPI', icon: '📱' },
                          { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
                          { value: 'cash', label: 'Cash', icon: '💰' }
                        ].map(({ value, label, icon }) => (
                          <label key={value} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={value}
                              checked={bookingData.paymentMethod === value}
                              onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                              className="border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 text-lg">{icon}</span>
                            <span className="ml-3 text-sm font-medium text-gray-700">{label}</span>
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
              
              {/* Cab Details */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <img 
                    src={selectedCab.image} 
                    alt={selectedCab.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedCab.name}</h4>
                    <p className="text-sm text-gray-600">{selectedCab.cabType}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>⭐ {selectedCab.rating}</span>
                  <span>•</span>
                  <span>{selectedCab.driver}</span>
                </div>
              </div>

              {/* Trip Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">From:</span>
                  <span className="font-medium">{searchData.pickup}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium">{searchData.dropoff}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{searchData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{searchData.time}</span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Base Fare</span>
                    <span>{formatPrice(selectedCab.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span>{formatPrice(selectedCab.price * 0.1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Convenience Fee</span>
                    <span>{formatPrice(50)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-blue-600">{formatPrice(selectedCab.price + (selectedCab.price * 0.1) + 50)}</span>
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

export default CabBooking 