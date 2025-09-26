import React from 'react'

function CruiseReview({ bookingData, onSubmit, onBack, formatPrice }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Review Your Booking</h1>
                <p className="text-gray-600">Please review your booking details before confirming</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Booking Summary</h2>
              
              {/* Cruise Details */}
              <div className="border border-gray-200 rounded-xl p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{bookingData.cruise?.name}</h3>
                    <p className="text-gray-600">{bookingData.cruise?.cruiseLine}</p>
                    <p className="text-gray-600">{bookingData.cruise?.duration}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">
                      {formatPrice(bookingData.selectedCabin?.price || 0)}
                    </p>
                    <p className="text-sm text-gray-500">per person</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Destination</p>
                    <p className="font-medium text-gray-900">{bookingData.cruise?.destination}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Departure Port</p>
                    <p className="font-medium text-gray-900">{bookingData.cruise?.departurePort}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Arrival Port</p>
                    <p className="font-medium text-gray-900">{bookingData.cruise?.arrivalPort}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Cabin Type</p>
                    <p className="font-medium text-gray-900">{bookingData.selectedCabin?.type}</p>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="border border-gray-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Guest Information</h3>
                <div className="space-y-4">
                  {bookingData.guests?.map((guest, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">
                          {guest.firstName} {guest.lastName}
                        </p>
                        <p className="text-sm text-gray-600">Age: {guest.age}</p>
                        {guest.passport && (
                          <p className="text-sm text-gray-600">Passport: {guest.passport}</p>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">Guest {index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="border border-gray-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium text-gray-900">
                      {bookingData.contactInfo?.firstName} {bookingData.contactInfo?.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">{bookingData.contactInfo?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium text-gray-900">{bookingData.contactInfo?.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Country</p>
                    <p className="font-medium text-gray-900">{bookingData.contactInfo?.country}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="font-medium text-gray-900">
                      {bookingData.contactInfo?.address}, {bookingData.contactInfo?.city}, {bookingData.contactInfo?.state} {bookingData.contactInfo?.zipCode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="border border-gray-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Payment Method</span>
                    <span className="font-medium text-gray-900 capitalize">
                      {bookingData.paymentMethod}
                    </span>
                  </div>
                  {bookingData.paymentMethod === 'card' && bookingData.cardInfo && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Card Number</span>
                        <span className="font-medium text-gray-900">
                          **** **** **** {bookingData.cardInfo.cardNumber.slice(-4)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-gray-600">Card Holder</span>
                        <span className="font-medium text-gray-900">{bookingData.cardInfo.cardHolder}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="border border-gray-200 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Terms & Conditions</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>• Cancellation policy: 50% refund up to 30 days before departure</p>
                  <p>• Name changes allowed up to 7 days before departure</p>
                  <p>• Travel insurance is recommended but not included</p>
                  <p>• All prices include taxes and port fees</p>
                  <p>• Passport must be valid for at least 6 months beyond travel date</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <button
                  onClick={onBack}
                  className="px-6 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
                >
                  Back
                </button>
                <button
                  onClick={onSubmit}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>

          {/* Price Summary Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Cabin Price</span>
                  <span className="font-medium text-gray-900">
                    {formatPrice(bookingData.selectedCabin?.price || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Number of Guests</span>
                  <span className="font-medium text-gray-900">
                    {bookingData.guests?.length || 1}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span className="font-medium text-gray-900">Included</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Port Charges</span>
                  <span className="font-medium text-gray-900">Included</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Gratuities</span>
                  <span className="font-medium text-gray-900">Included</span>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between font-semibold text-lg text-gray-900">
                    <span>Total Amount</span>
                    <span>{formatPrice(bookingData.selectedCabin?.price || 0)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">All prices in Indian Rupees</p>
                </div>
              </div>

              {/* Important Notes */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Important Notes</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Booking confirmation will be sent via email</li>
                  <li>• Check-in opens 3 hours before departure</li>
                  <li>• Valid passport required for international cruises</li>
                  <li>• Travel insurance recommended</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CruiseReview 