import React, { useState } from 'react'

function HotelReview({ selectedHotel, searchData, onBack, onConfirm }) {
  const [guestDetails, setGuestDetails] = useState({
    title: 'Mr',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    countryCode: '+91'
  })

  const [state, setState] = useState('Gujarat')
  const [saveBillingDetails, setSaveBillingDetails] = useState(false)
  const [gstDetails, setGstDetails] = useState(false)

  const handleInputChange = (field, value) => {
    setGuestDetails(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleConfirmBooking = () => {
    const bookingData = {
      hotel: selectedHotel,
      searchData,
      guestDetails,
      state,
      saveBillingDetails,
      gstDetails,
      totalAmount: selectedHotel.price + 360 // Base price + taxes
    }
    onConfirm(bookingData)
  }

  const priceBreakdown = {
    basePrice: selectedHotel.price,
    taxes: 360,
    total: selectedHotel.price + 360
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Search Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 py-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="CITY, AREA OR PROPERTY"
                value={`${selectedHotel.name}, ${selectedHotel.location}, Goa`}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="CHECK-IN"
                value={searchData.checkIn}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="CHECK-OUT"
                value={searchData.checkOut}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="ROOMS & GUESTS"
                value={searchData.guests}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200">
              SEARCH
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Booking Details */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Review your Booking</h1>

            {/* Hotel Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <img
                    src={selectedHotel.images[0]}
                    alt={selectedHotel.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedHotel.name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < selectedHotel.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">Couple Friendly</span>
                    </div>
                    <p className="text-sm text-gray-600">{selectedHotel.address}</p>
                  </div>
                </div>
              </div>

              {/* Check-in/Check-out Details */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-sm text-gray-600">Check In</div>
                  <div className="font-semibold text-gray-900">{searchData.checkIn}</div>
                  <div className="text-xs text-gray-500">at {selectedHotel.propertyRules.checkIn}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-600">1 NIGHT</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-600">Check Out</div>
                  <div className="font-semibold text-gray-900">{searchData.checkOut}</div>
                  <div className="text-xs text-gray-500">at {selectedHotel.propertyRules.checkOut}</div>
                </div>
              </div>

              <div className="text-center text-sm text-gray-600">
                1 Night | {searchData.guests} | 1 Room
              </div>
            </div>

            {/* Room Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Luxe Queen Room</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm text-gray-600">Room Only</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm text-gray-600">No meals included</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm text-gray-600">Non-Refundable</span>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                See Inclusions
              </button>
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="text-sm font-medium text-red-800">Non-Refundable</div>
                <div className="text-xs text-red-600">Refund is not applicable for this booking</div>
                <button className="text-blue-600 hover:text-blue-700 text-xs font-medium mt-1">
                  Cancellation policy details
                </button>
              </div>
            </div>

            {/* Upgrade Your Stay */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upgrade Your Stay</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="upgrade"
                    className="text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Add Breakfast for ₹784 for all guests</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="upgrade"
                    className="text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Add Breakfast + Lunch/Dinner for ₹1344 for all guests</span>
                </label>
              </div>
            </div>

            {/* Important Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Important information</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Primary Guest should be atleast 18 years of age.</li>
                <li>• Passport, Aadhaar and Driving License are accepted as ID proof(s)</li>
                <li>• Pets are not allowed</li>
                <li>• Unmarried couples allowed</li>
              </ul>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium mt-4">
                View More
              </button>
            </div>

            {/* Guest Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Guest Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TITLE</label>
                  <select
                    value={guestDetails.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Ms">Ms</option>
                    <option value="Dr">Dr</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      value={guestDetails.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={guestDetails.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    value={guestDetails.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Booking voucher will be sent to this email ID</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">MOBILE NUMBER</label>
                  <div className="flex space-x-2">
                    <select
                      value={guestDetails.countryCode}
                      onChange={(e) => handleInputChange('countryCode', e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      type="tel"
                      value={guestDetails.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      placeholder="Contact Number"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={gstDetails}
                    onChange={(e) => setGstDetails(e.target.checked)}
                    className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Enter GST Details (Optional)</span>
                </label>

                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  + Add Guest
                </button>
              </div>
            </div>

            {/* Login Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-800">
                  Login to prefill traveller details and get access to secret deals
                </span>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                  LOGIN
                </button>
              </div>
            </div>

            {/* Your State */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your State</h3>
              <p className="text-xs text-gray-500 mb-4">
                Required for GST purpose on your tax invoice. You can edit this anytime later in your profile section.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select the State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Gujarat">Gujarat</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={saveBillingDetails}
                    onChange={(e) => setSaveBillingDetails(e.target.checked)}
                    className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Confirm and save billing details to your profile</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Price Summary */}
          <div className="lg:w-80">
            {/* Price Breakup */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Breakup</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">1 Room x 1 Night</span>
                  <span className="text-sm text-gray-600">Base Price</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">₹{priceBreakdown.basePrice.toLocaleString()}</span>
                  <span className="text-sm text-gray-600">₹{priceBreakdown.basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hotel Taxes</span>
                  <span className="text-sm text-gray-600">₹{priceBreakdown.taxes}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total Amount to be paid</span>
                    <span className="font-semibold text-gray-900">₹{priceBreakdown.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coupon Codes */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Coupon Codes</h3>
              <p className="text-sm text-gray-600 mb-4">No coupon codes applicable for this property.</p>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-yellow-800">MMT Gift Cards can be applied at payment step</p>
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Have a Coupon Code"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Why Sign Up */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">WHY SIGN UP OR LOGIN</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-700">Get access to Secret Deals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-700">Book Faster - we'll save & pre-enter your details</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-700">Manage your bookings from one place</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Back
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Total Amount</div>
              <div className="text-xl font-bold text-gray-900">₹{priceBreakdown.total.toLocaleString()}</div>
            </div>
            <button
              onClick={handleConfirmBooking}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>

      {/* Security Banner */}
      <div className="fixed bottom-20 left-4 bg-green-100 border border-green-200 rounded-lg p-3 shadow-lg">
        <div className="flex items-center space-x-2">
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="text-sm text-green-800">
            Chase the adrenaline rush worry-free! Secure your trip against sudden events
          </span>
        </div>
      </div>
    </div>
  )
}

export default HotelReview 