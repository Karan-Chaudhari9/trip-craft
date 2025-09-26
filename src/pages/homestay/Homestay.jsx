import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import HomestaySearch from './components/HomestaySearch'
import HomestayFilters from './components/HomestayFilters'
import HomestayResults from './components/HomestayResults'
import HomestayDetails from './components/HomestayDetails'
import HomestayBooking from './components/HomestayBooking'

function Homestay() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    location: searchParams.get('location') || 'Goa',
    checkIn: searchParams.get('checkIn') || '2024-12-15',
    checkOut: searchParams.get('checkOut') || '2024-12-18',
    guests: searchParams.get('guests') || '2 Guests'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 15000],
    propertyTypes: [],
    amenities: [],
    rating: 'all'
  })

  const [sortBy, setSortBy] = useState('price')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedHomestay, setSelectedHomestay] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'details', 'booking', 'confirmation'

  // Enhanced homestay data with better images and details
  const [homestays, setHomestays] = useState([
    {
      id: 1,
      name: 'Cozy Beach Villa',
      host: 'Priya & Rajesh',
      location: 'Goa',
      price: 3500,
      rating: 4.8,
      propertyType: 'Villa',
      amenities: ['WiFi', 'Kitchen', 'Pool', 'Beach Access', 'Local Food'],
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
      description: 'Beautiful villa with direct beach access and stunning ocean views. Experience authentic Goan hospitality.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop'
      ]
    },
    {
      id: 2,
      name: 'Heritage Homestay',
      host: 'Meera & Family',
      location: 'Jaipur',
      price: 2800,
      rating: 4.6,
      propertyType: 'Heritage',
      amenities: ['WiFi', 'Kitchen', 'Garden', 'Traditional Food', 'Cultural Tours'],
      image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=400&h=250&fit=crop',
      description: 'Experience authentic Rajasthani hospitality in this heritage property with traditional architecture.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=250&fit=crop'
      ]
    },
    {
      id: 3,
      name: 'Mountain Retreat',
      host: 'Anita & Suresh',
      location: 'Manali',
      price: 4200,
      rating: 4.9,
      propertyType: 'Cottage',
      amenities: ['WiFi', 'Kitchen', 'Mountain View', 'Fireplace', 'Adventure Tours'],
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop',
      description: 'Peaceful cottage with panoramic mountain views and modern amenities. Perfect for nature lovers.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=400&h=250&fit=crop'
      ]
    },
    {
      id: 4,
      name: 'Treehouse Paradise',
      host: 'Rahul & Family',
      location: 'Coorg',
      price: 3800,
      rating: 4.7,
      propertyType: 'Treehouse',
      amenities: ['WiFi', 'Kitchen', 'Garden', 'Mountain View', 'Local Tours', 'Coffee Estate'],
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop',
      description: 'Unique treehouse experience surrounded by coffee plantations. Wake up to the sounds of nature.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop'
      ]
    },
    {
      id: 5,
      name: 'Farmhouse Retreat',
      host: 'Sunita & Rajesh',
      location: 'Punjab',
      price: 3200,
      rating: 4.5,
      propertyType: 'Farmhouse',
      amenities: ['WiFi', 'Kitchen', 'Garden', 'Traditional Food', 'Pet Friendly', 'Farm Tours'],
      image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=400&h=250&fit=crop',
      description: 'Experience rural life with modern comforts in this beautiful farmhouse. Fresh farm-to-table meals included.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=400&h=250&fit=crop'
      ]
    },
    {
      id: 6,
      name: 'Lakeside Villa',
      host: 'Vikram & Priya',
      location: 'Udaipur',
      price: 4500,
      rating: 4.9,
      propertyType: 'Villa',
      amenities: ['WiFi', 'Kitchen', 'Pool', 'Lake View', 'Boat Rides', 'Cultural Shows'],
      image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&h=250&fit=crop',
      description: 'Luxurious villa with stunning lake views and traditional architecture. Experience the romance of Udaipur.',
      cancellation: 'Free cancellation',
      instantBook: true,
      images: [
        'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop'
      ]
    }
  ])

  const handleSearch = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setBookingStep('search') // Stay on search results after search
    }, 2000)
  }

  const handleHomestaySelect = (homestay) => {
    setSelectedHomestay(homestay)
    setBookingStep('details')
  }

  const handleBookingBack = () => {
    if (bookingStep === 'details') {
      setBookingStep('search')
      setSelectedHomestay(null)
    } else if (bookingStep === 'booking') {
      setBookingStep('details')
    } else if (bookingStep === 'confirmation') {
      setBookingStep('booking')
    }
  }

  const handleProceedToBooking = () => {
    setBookingStep('booking')
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Booking confirmed:', bookingData)
    setBookingStep('confirmation')
    // Here you would typically send the booking data to your backend
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Homestay Search Section */}
      {bookingStep === 'search' && (
        <>
          <HomestaySearch
            searchData={searchData}
            setSearchData={setSearchData}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <HomestayFilters
                filters={filters}
                setFilters={setFilters}
                sortBy={sortBy}
                setSortBy={setSortBy}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
              />

              {/* Homestay Results */}
              <HomestayResults
                homestays={homestays}
                filters={filters}
                sortBy={sortBy}
                onSelectHomestay={handleHomestaySelect}
              />
            </div>
          </div>
        </>
      )}

      {/* Homestay Details Section */}
      {bookingStep === 'details' && selectedHomestay && (
        <HomestayDetails
          homestay={selectedHomestay}
          searchData={searchData}
          onBack={handleBookingBack}
          onProceedToBooking={handleProceedToBooking}
        />
      )}

      {/* Homestay Booking Section */}
      {bookingStep === 'booking' && selectedHomestay && (
        <HomestayBooking
          selectedHomestay={selectedHomestay}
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
                Your homestay has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">TRP-2024-67890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Homestay</span>
                    <span className="font-semibold">{selectedHomestay?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Host</span>
                    <span className="font-semibold">{selectedHomestay?.host}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in</span>
                    <span className="font-semibold">15 Dec 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out</span>
                    <span className="font-semibold">18 Dec 2024</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => {
                    setBookingStep('search')
                    setSelectedHomestay(null)
                  }}
                  className="bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Another Homestay
                </button>
                <button className="bg-white border-2 border-blue-400 text-blue-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-blue-50 shadow-lg hover:shadow-xl">
                  Download Voucher
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Homestay 