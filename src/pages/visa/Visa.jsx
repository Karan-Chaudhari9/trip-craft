import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import VisaSearch from './components/VisaSearch'
import VisaFilters from './components/VisaFilters'
import VisaBooking from './components/VisaBooking'

function Visa() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    destination: searchParams.get('destination') || 'Germany',
    visaType: searchParams.get('visaType') || 'Tourist Visa',
    nationality: searchParams.get('nationality') || 'Indian',
    purpose: searchParams.get('purpose') || 'Leisure',
    duration: searchParams.get('duration') || '30 days'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 100000],
    visaTypes: [],
    processingTime: 'all'
  })

  const [sortBy, setSortBy] = useState('price')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedVisa, setSelectedVisa] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'booking', 'confirmation'

  // Enhanced visa data with content from MakeMyTrip
  const visas = [
    {
      id: 1,
      destination: 'Germany',
      visaType: 'Tourist Visa',
      price: 8500,
      processingTime: '15-20 days',
      validity: '90 days',
      requirements: ['Passport', 'Photo', 'Bank Statement', 'Travel Insurance', 'Flight Itinerary', 'Hotel Bookings'],
      description: 'Schengen tourist visa for leisure travel to Germany and other Schengen countries.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'Application Review', 'Interview Preparation', 'Visa Tracking'],
      rating: 4.8,
      reviews: 1247,
      successRate: '98%',
      documents: ['Passport Copy', 'Passport Size Photos', 'Bank Statements (3 months)', 'Employment Letter', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '15-20 days', price: 8500 },
        { type: 'Express', time: '7-10 days', price: 12000 },
        { type: 'Premium', time: '3-5 days', price: 18000 }
      ]
    },
    {
      id: 2,
      destination: 'USA',
      visaType: 'Tourist Visa',
      price: 15000,
      processingTime: '10-15 days',
      validity: '10 years',
      requirements: ['Passport', 'Photo', 'DS-160 Form', 'Bank Statement', 'Employment Letter', 'Travel Insurance'],
      description: 'B1/B2 tourist visa for leisure and business travel to the United States.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'DS-160 Assistance', 'Interview Preparation', 'Visa Tracking', '24/7 Support'],
      rating: 4.7,
      reviews: 2156,
      successRate: '95%',
      documents: ['Passport Copy', 'Passport Size Photos', 'DS-160 Confirmation', 'Bank Statements (6 months)', 'Employment Letter', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '10-15 days', price: 15000 },
        { type: 'Express', time: '5-7 days', price: 22000 },
        { type: 'Premium', time: '2-3 days', price: 30000 }
      ]
    },
    {
      id: 3,
      destination: 'UK',
      visaType: 'Business Visa',
      price: 12000,
      processingTime: '15-20 days',
      validity: '6 months',
      requirements: ['Passport', 'Photo', 'Business Letter', 'Financial Documents', 'Travel Insurance'],
      description: 'Business visa for professional travel and meetings in the United Kingdom.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'Business Letter Assistance', 'Interview Preparation', 'Visa Tracking'],
      rating: 4.6,
      reviews: 892,
      successRate: '96%',
      documents: ['Passport Copy', 'Passport Size Photos', 'Business Letter', 'Bank Statements (3 months)', 'Employment Letter', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '15-20 days', price: 12000 },
        { type: 'Express', time: '5-7 days', price: 18000 },
        { type: 'Premium', time: '1-2 days', price: 25000 }
      ]
    },
    {
      id: 4,
      destination: 'Canada',
      visaType: 'Student Visa',
      price: 9500,
      processingTime: '20-25 days',
      validity: 'Duration of course',
      requirements: ['Passport', 'Photo', 'Admission Letter', 'Financial Proof', 'Medical Certificate'],
      description: 'Study permit for educational purposes in Canada.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'Application Review', 'Interview Preparation', 'Visa Tracking', 'Education Counseling'],
      rating: 4.5,
      reviews: 1567,
      successRate: '94%',
      documents: ['Passport Copy', 'Passport Size Photos', 'Admission Letter', 'Financial Documents', 'Medical Certificate', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '20-25 days', price: 9500 },
        { type: 'Express', time: '10-15 days', price: 15000 },
        { type: 'Premium', time: '5-7 days', price: 22000 }
      ]
    },
    {
      id: 5,
      destination: 'Australia',
      visaType: 'Tourist Visa',
      price: 7500,
      processingTime: '10-15 days',
      validity: '12 months',
      requirements: ['Passport', 'Photo', 'Financial Documents', 'Travel Insurance', 'Flight Itinerary'],
      description: 'Tourist visa for leisure travel to Australia.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'Application Review', 'Visa Tracking', '24/7 Support'],
      rating: 4.4,
      reviews: 1034,
      successRate: '97%',
      documents: ['Passport Copy', 'Passport Size Photos', 'Bank Statements (3 months)', 'Employment Letter', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '10-15 days', price: 7500 },
        { type: 'Express', time: '5-7 days', price: 12000 },
        { type: 'Premium', time: '2-3 days', price: 18000 }
      ]
    },
    {
      id: 6,
      destination: 'Schengen',
      visaType: 'Business Visa',
      price: 8000,
      processingTime: '15-20 days',
      validity: '90 days',
      requirements: ['Passport', 'Photo', 'Business Letter', 'Financial Documents', 'Travel Insurance'],
      description: 'Schengen business visa for professional travel across Europe.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      features: ['Documentation Support', 'Business Letter Assistance', 'Interview Preparation', 'Visa Tracking'],
      rating: 4.3,
      reviews: 678,
      successRate: '95%',
      documents: ['Passport Copy', 'Passport Size Photos', 'Business Letter', 'Bank Statements (3 months)', 'Employment Letter', 'Travel Insurance'],
      processingOptions: [
        { type: 'Standard', time: '15-20 days', price: 8000 },
        { type: 'Express', time: '7-10 days', price: 13000 },
        { type: 'Premium', time: '3-5 days', price: 20000 }
      ]
    }
  ]

  const [filteredVisas, setFilteredVisas] = useState(visas)

  useEffect(() => {
    let filtered = visas.filter(visa => {
      if (visa.price < filters.priceRange[0] || visa.price > filters.priceRange[1]) return false
      if (filters.visaTypes.length > 0 && !filters.visaTypes.includes(visa.visaType)) return false
      if (filters.processingTime !== 'all') {
        const processingDays = parseInt(visa.processingTime.split('-')[0])
        if (filters.processingTime === '1-3 days' && processingDays > 3) return false
        if (filters.processingTime === '3-7 days' && (processingDays < 3 || processingDays > 7)) return false
        if (filters.processingTime === '7-15 days' && (processingDays < 7 || processingDays > 15)) return false
        if (filters.processingTime === '15-30 days' && (processingDays < 15 || processingDays > 30)) return false
      }
      return true
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price
        case 'price-desc': return b.price - a.price
        case 'time': return parseInt(a.processingTime.split('-')[0]) - parseInt(b.processingTime.split('-')[0])
        case 'popular': return b.reviews - a.reviews
        case 'rating': return b.rating - a.rating
        default: return 0
      }
    })

    setFilteredVisas(filtered)
  }, [filters, sortBy])

  const handleSearch = () => {
    setIsLoading(true)
    setTimeout(() => {
      const params = new URLSearchParams()
      Object.entries(searchData).forEach(([key, value]) => {
        if (value) params.set(key, value)
      })
      setSearchParams(params)
      setIsLoading(false)
    }, 1000)
  }

  const handleVisaSelect = (visa) => {
    setSelectedVisa(visa)
    setBookingStep('booking')
  }

  const handleBookingBack = () => {
    setBookingStep('search')
    setSelectedVisa(null)
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Visa application confirmed:', bookingData)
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
      {/* Visa Search Section */}
      {bookingStep === 'search' && (
        <>
          <VisaSearch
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
                <VisaFilters
                  filters={filters}
                  setFilters={setFilters}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </div>

              {/* Visa Results */}
              <div className="lg:w-3/4">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Available Visa Services</h2>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{filteredVisas.length} visa services found</span>
                  </div>
                </div>

                <div className="grid gap-6">
                  {filteredVisas.map((visa) => (
                    <div key={visa.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img 
                            src={visa.image} 
                            alt={visa.destination}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{visa.destination} {visa.visaType}</h3>
                              <p className="text-gray-600 mb-2">{visa.description}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                  </svg>
                                  {visa.rating} ({visa.reviews} reviews)
                                </span>
                                <span>•</span>
                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">{visa.successRate} Success Rate</span>
                                <span>•</span>
                                <span className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {visa.processingTime}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-600">
                                {formatPrice(visa.price)}
                              </div>
                              <div className="text-sm text-gray-500">Starting from</div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                            <div>
                              <span className="text-gray-500">Processing:</span>
                              <div className="font-medium">{visa.processingTime}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Validity:</span>
                              <div className="font-medium">{visa.validity}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Success Rate:</span>
                              <div className="font-medium">{visa.successRate}</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Documents:</span>
                              <div className="font-medium">{visa.documents.length} required</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex flex-wrap gap-1">
                                {visa.features.slice(0, 3).map((feature, index) => (
                                  <span key={index} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button 
                              onClick={() => handleVisaSelect(visa)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                            >
                              Apply Now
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

      {/* Visa Booking Section */}
      {bookingStep === 'booking' && selectedVisa && (
        <VisaBooking
          selectedVisa={selectedVisa}
          searchData={searchData}
          onBack={handleBookingBack}
          onConfirm={handleBookingConfirm}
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
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
              <p className="text-gray-600 mb-8">
                Your visa application has been successfully submitted. Our team will review your documents and contact you shortly.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Application Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Application Reference</span>
                    <span className="font-semibold">VISA{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Destination</span>
                    <span className="font-semibold">{selectedVisa?.destination}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Visa Type</span>
                    <span className="font-semibold">{selectedVisa?.visaType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Processing Time</span>
                    <span className="font-semibold">{selectedVisa?.processingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Validity</span>
                    <span className="font-semibold">{selectedVisa?.validity}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setBookingStep('search')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl transition-colors duration-200"
              >
                Apply for Another Visa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Visa 