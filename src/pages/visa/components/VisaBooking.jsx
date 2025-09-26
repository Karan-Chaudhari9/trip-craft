import React, { useState } from 'react'

function VisaBooking({ selectedVisa, searchData, onBack, onConfirm }) {
  const [bookingStep, setBookingStep] = useState(1) // 1: Applicant Info, 2: Documents, 3: Payment
  const [bookingData, setBookingData] = useState({
    applicantInfo: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      passportNumber: '',
      passportExpiry: '',
      nationality: '',
      phone: '',
      email: '',
      address: ''
    },
    documents: {
      passport: null,
      photo: null,
      bankStatement: null,
      employmentLetter: null,
      travelInsurance: null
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

  const handleFileUpload = (field, file) => {
    setBookingData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [field]: file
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
      visa: selectedVisa,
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
            <span>Applicant Info</span>
            <span>Documents</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              {/* Step 1: Applicant Information */}
              {bookingStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Applicant Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          value={bookingData.applicantInfo.firstName}
                          onChange={(e) => handleInputChange('applicantInfo', 'firstName', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter first name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          value={bookingData.applicantInfo.lastName}
                          onChange={(e) => handleInputChange('applicantInfo', 'lastName', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter last name"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                        <input
                          type="date"
                          value={bookingData.applicantInfo.dateOfBirth}
                          onChange={(e) => handleInputChange('applicantInfo', 'dateOfBirth', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nationality</label>
                        <input
                          type="text"
                          value={bookingData.applicantInfo.nationality}
                          onChange={(e) => handleInputChange('applicantInfo', 'nationality', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter nationality"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Passport Number</label>
                        <input
                          type="text"
                          value={bookingData.applicantInfo.passportNumber}
                          onChange={(e) => handleInputChange('applicantInfo', 'passportNumber', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter passport number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Passport Expiry Date</label>
                        <input
                          type="date"
                          value={bookingData.applicantInfo.passportExpiry}
                          onChange={(e) => handleInputChange('applicantInfo', 'passportExpiry', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={bookingData.applicantInfo.phone}
                          onChange={(e) => handleInputChange('applicantInfo', 'phone', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input
                          type="email"
                          value={bookingData.applicantInfo.email}
                          onChange={(e) => handleInputChange('applicantInfo', 'email', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter email address"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <textarea
                        value={bookingData.applicantInfo.address}
                        onChange={(e) => handleInputChange('applicantInfo', 'address', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="3"
                        placeholder="Enter complete address"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Document Upload */}
              {bookingStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Required Documents</h2>
                  <div className="space-y-6">
                    {[
                      { field: 'passport', label: 'Passport Copy', icon: 'document-text', required: true },
                      { field: 'photo', label: 'Passport Size Photo', icon: 'camera', required: true },
                      { field: 'bankStatement', label: 'Bank Statement (Last 3 months)', icon: 'building-library', required: true },
                      { field: 'employmentLetter', label: 'Employment Letter', icon: 'briefcase', required: false },
                      { field: 'travelInsurance', label: 'Travel Insurance', icon: 'shield-check', required: false }
                    ].map(({ field, label, icon, required }) => (
                      <div key={field} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="w-5 h-5">
                              {icon === 'document-text' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              )}
                              {icon === 'camera' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                              )}
                              {icon === 'building-library' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                              )}
                              {icon === 'briefcase' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                                </svg>
                              )}
                              {icon === 'shield-check' && (
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                              )}
                            </span>
                            <span className="font-medium text-gray-900">{label}</span>
                            {required && <span className="text-red-500 text-sm">*</span>}
                          </div>
                          {bookingData.documents[field] && (
                            <span className="text-green-600 text-sm">✓ Uploaded</span>
                          )}
                        </div>
                        <input
                          type="file"
                          onChange={(e) => handleFileUpload(field, e.target.files[0])}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                        <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
                      </div>
                    ))}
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
                  {bookingStep === 3 ? 'Confirm Application' : 'Next'}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Summary</h3>
              
              {/* Visa Details */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <img 
                    src={selectedVisa.image} 
                    alt={selectedVisa.destination}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedVisa.destination}</h4>
                    <p className="text-sm text-gray-600">{selectedVisa.visaType}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>⏱️ {selectedVisa.processingTime}</span>
                  <span>•</span>
                  <span>📅 {selectedVisa.validity}</span>
                </div>
              </div>

              {/* Application Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Destination:</span>
                  <span className="font-medium">{searchData.destination}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Visa Type:</span>
                  <span className="font-medium">{searchData.visaType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Nationality:</span>
                  <span className="font-medium">{searchData.nationality}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Purpose:</span>
                  <span className="font-medium">{searchData.purpose}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{searchData.duration}</span>
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements</h4>
                <div className="space-y-1">
                  {selectedVisa.requirements.map((req, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">•</span>
                      {req}
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Visa Fee</span>
                    <span>{formatPrice(selectedVisa.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Processing Fee</span>
                    <span>{formatPrice(selectedVisa.price * 0.1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service Charge</span>
                    <span>{formatPrice(500)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-blue-600">{formatPrice(selectedVisa.price + (selectedVisa.price * 0.1) + 500)}</span>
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

export default VisaBooking 