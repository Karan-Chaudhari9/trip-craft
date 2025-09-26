import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import HotelSearch from './components/HotelSearch'
import HotelFilters from './components/HotelFilters'
import HotelResults from './components/HotelResults'
import HotelDetails from './components/HotelDetails'
import HotelBooking from './components/HotelBooking'
import HotelReview from './components/HotelReview'

function Hotel() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchData, setSearchData] = useState({
    location: searchParams.get('location') || '',
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: searchParams.get('guests') || '2 Adults',
    rooms: searchParams.get('rooms') || '1 Room'
  })

  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    starRating: [],
    amenities: [],
    propertyType: 'all',
    distance: 'all',
    suggestedForYou: [],
    quickFilters: []
  })

  const [sortBy, setSortBy] = useState('popular')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedHotel, setSelectedHotel] = useState(null)
  const [bookingStep, setBookingStep] = useState('search') // 'search', 'details', 'booking', 'review', 'confirmation'
  const [viewMode, setViewMode] = useState('list') // 'list', 'grid', 'map'

  // Enhanced hotel data with detailed information
  const [hotels, setHotels] = useState([
    {
      id: 1,
      name: 'Ginger Goa, Candolim',
      location: 'Candolim',
      address: '195/23-A/B, Candolim Main Road, Near Lawande Super Market, Anna Waddo, Candolim, Saligao, North Goa, Goa, India',
      rating: 4,
      price: 2999,
      originalPrice: 3500,
      discount: 14,
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop'
      ],
      amenities: ['Swimming Pool', 'Gym', 'Kids Play Area', 'Indoor Games', 'Restaurant', '24-hour Room Service', 'Lounge', 'Yoga', 'Butler Services'],
      propertyType: 'Resort',
      distance: '870 m drive to Candolim Beach',
      reviews: 1252,
      reviewScore: 4.4,
      availableRooms: 45,
      refundable: true,
      breakfast: false,
      cancellation: 'Free cancellation',
      coupleFriendly: true,
      lastMinuteDeal: false,
      superPackage: false,
      roomTypes: [
        {
          id: 1,
          name: 'Luxe Queen Room',
          size: '210 sq.ft (20 sq.mt)',
          view: 'City View',
          bed: '1 Queen Bed',
          bathroom: '1 Bathroom',
          price: 2999,
          originalPrice: 3500,
          amenities: ['Laundry Service', 'Housekeeping', 'Iron/Ironing Board', 'Air Conditioning', 'In-room Dining', 'Wi-Fi'],
          packages: [
            {
              name: 'Room Only',
              price: 2999,
              originalPrice: 3500,
              inclusions: [
                'No meals included',
                'Enjoy complimentary 2 Pint(s) of Beer',
                'Enjoy Happy Hours with 1+1 offer',
                'Early check-in upto 2 hrs (subject to availability)',
                '20% off on Food & Beverage services',
                'Non-Refundable'
              ]
            },
            {
              name: 'Room with Breakfast',
              price: 3999,
              originalPrice: 4500,
              badge: 'Super Package',
              inclusions: [
                'Breakfast included',
                'Enjoy complimentary 2 Pint(s) of Beer',
                'Enjoy Happy Hours with 1+1 offer',
                'Early check-in upto 2 hrs (subject to availability)',
                '20% off on Food & Beverage services',
                '10% Off on Laundry service',
                'Non-Refundable'
              ]
            }
          ]
        },
        {
          id: 2,
          name: 'Luxe Twin Room',
          size: '240 sq.ft (22 sq.mt)',
          view: 'Garden View',
          bed: '2 Twin Beds',
          bathroom: '1 Bathroom',
          price: 3499,
          originalPrice: 4000,
          amenities: ['Laundry Service', 'Housekeeping', 'Iron/Ironing Board', 'Air Conditioning', 'In-room Dining', 'Wi-Fi'],
          packages: [
            {
              name: 'Room Only',
              price: 3499,
              originalPrice: 4000,
              inclusions: [
                'No meals included',
                'Enjoy complimentary 2 Pint(s) of Beer',
                'Enjoy Happy Hours with 1+1 offer',
                'Early check-in upto 2 hrs (subject to availability)',
                '20% off on Food & Beverage services',
                'Non-Refundable'
              ]
            }
          ]
        }
      ],
      propertyRules: {
        checkIn: '2 PM',
        checkOut: '12 PM',
        coupleFriendly: true,
        unmarriedCouples: true,
        localIds: true,
        primaryGuestAge: 18,
        acceptedIds: ['Passport', 'Aadhaar', 'Driving License'],
        pets: false,
        groupBooking: 'Bookings with more than 7 rooms are considered group bookings'
      },
      photos: {
        property: 36,
        rooms: 5,
        guest: 960
      },
      userReviews: {
        total: 1253,
        excellent: 657,
        veryGood: 234,
        good: 123,
        average: 89,
        poor: 150
      }
    },
    {
      id: 2,
      name: 'Avataara Resort & Spa',
      location: 'Vagator',
      address: 'Vagator Beach Road, Vagator, North Goa, Goa, India',
      rating: 5,
      price: 7150,
      originalPrice: 13000,
      discount: 45,
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
      ],
      amenities: ['Swimming Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Yoga', 'Butler Services', 'Room Service'],
      propertyType: 'Resort',
      distance: '2 km drive to Anjuna Beach',
      reviews: 231,
      reviewScore: 4.7,
      availableRooms: 32,
      refundable: true,
      breakfast: true,
      cancellation: 'Free cancellation',
      coupleFriendly: true,
      lastMinuteDeal: true,
      superPackage: true,
      sponsored: true,
      roomTypes: [
        {
          id: 1,
          name: 'Deluxe Garden View Room',
          size: '280 sq.ft (26 sq.mt)',
          view: 'Garden View',
          bed: '1 King Bed',
          bathroom: '1 Bathroom',
          price: 7150,
          originalPrice: 13000,
          amenities: ['Laundry Service', 'Housekeeping', 'Iron/Ironing Board', 'Air Conditioning', 'In-room Dining', 'Wi-Fi', 'Mini Bar'],
          packages: [
            {
              name: 'Room with Breakfast',
              price: 7150,
              originalPrice: 13000,
              badge: 'Last Minute Deal',
              inclusions: [
                'Breakfast Included',
                'Complimentary Hi-Tea',
                'Enjoy breakfast till noon & free minibar, once during the stay',
                'Early check-in upto 2 hrs (subject to availability)',
                '20% off on Food & Beverage services',
                'Non-Refundable'
              ]
            }
          ]
        }
      ],
      propertyRules: {
        checkIn: '2 PM',
        checkOut: '12 PM',
        coupleFriendly: true,
        unmarriedCouples: true,
        localIds: true,
        primaryGuestAge: 18,
        acceptedIds: ['Passport', 'Aadhaar', 'Driving License'],
        pets: false,
        groupBooking: 'Bookings with more than 7 rooms are considered group bookings'
      },
      photos: {
        property: 42,
        rooms: 8,
        guest: 756
      },
      userReviews: {
        total: 231,
        excellent: 145,
        veryGood: 45,
        good: 23,
        average: 12,
        poor: 6
      }
    },
    {
      id: 3,
      name: 'SinO Beach Resort',
      location: 'Calangute',
      address: 'Calangute Beach Road, Calangute, North Goa, Goa, India',
      rating: 4,
      price: 4500,
      originalPrice: 6000,
      discount: 25,
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop'
      ],
      amenities: ['Swimming Pool', 'Restaurant', 'Bar', 'Gym', 'Parking', 'Room Service'],
      propertyType: 'Resort',
      distance: '1.5 km drive to Calangute Beach',
      reviews: 456,
      reviewScore: 4.1,
      availableRooms: 65,
      refundable: true,
      breakfast: true,
      cancellation: 'Free cancellation',
      coupleFriendly: true,
      lastMinuteDeal: false,
      superPackage: false,
      roomTypes: [
        {
          id: 1,
          name: 'Standard Room',
          size: '200 sq.ft (18 sq.mt)',
          view: 'Garden View',
          bed: '1 Queen Bed',
          bathroom: '1 Bathroom',
          price: 4500,
          originalPrice: 6000,
          amenities: ['Laundry Service', 'Housekeeping', 'Iron/Ironing Board', 'Air Conditioning', 'In-room Dining', 'Wi-Fi'],
          packages: [
            {
              name: 'Room with Breakfast',
              price: 4500,
              originalPrice: 6000,
              inclusions: [
                'Breakfast included',
                'Early check-in upto 2 hrs (subject to availability)',
                '20% off on Food & Beverage services',
                'Non-Refundable'
              ]
            }
          ]
        }
      ],
      propertyRules: {
        checkIn: '2 PM',
        checkOut: '12 PM',
        coupleFriendly: true,
        unmarriedCouples: true,
        localIds: true,
        primaryGuestAge: 18,
        acceptedIds: ['Passport', 'Aadhaar', 'Driving License'],
        pets: false,
        groupBooking: 'Bookings with more than 7 rooms are considered group bookings'
      },
      photos: {
        property: 28,
        rooms: 6,
        guest: 432
      },
      userReviews: {
        total: 456,
        excellent: 234,
        veryGood: 123,
        good: 67,
        average: 23,
        poor: 9
      }
    }
  ])

  const handleSearch = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setBookingStep('search')
    }, 2000)
  }

  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel)
    setBookingStep('details')
  }

  const handleBookingBack = () => {
    if (bookingStep === 'details') {
      setBookingStep('search')
      setSelectedHotel(null)
    } else if (bookingStep === 'booking') {
      setBookingStep('details')
    } else if (bookingStep === 'review') {
      setBookingStep('booking')
    }
  }

  const handleBookingConfirm = (bookingData) => {
    console.log('Booking confirmed:', bookingData)
    setBookingStep('confirmation')
  }

  const handleProceedToBooking = () => {
    setBookingStep('booking')
  }

  const handleProceedToReview = () => {
    setBookingStep('review')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hotel Search Section */}
      {bookingStep === 'search' && (
        <>
          <HotelSearch
            searchData={searchData}
            setSearchData={setSearchData}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <HotelFilters
                filters={filters}
                setFilters={setFilters}
                sortBy={sortBy}
                setSortBy={setSortBy}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />

              {/* Hotel Results */}
              <HotelResults
                hotels={hotels}
                filters={filters}
                sortBy={sortBy}
                onSelectHotel={handleHotelSelect}
                viewMode={viewMode}
              />
            </div>
          </div>
        </>
      )}

      {/* Hotel Details Section */}
      {bookingStep === 'details' && selectedHotel && (
        <HotelDetails
          hotel={selectedHotel}
          searchData={searchData}
          onBack={handleBookingBack}
          onProceedToBooking={handleProceedToBooking}
        />
      )}

      {/* Hotel Booking Section */}
      {bookingStep === 'booking' && selectedHotel && (
        <HotelBooking
          selectedHotel={selectedHotel}
          searchData={searchData}
          onBack={handleBookingBack}
          onProceedToReview={handleProceedToReview}
        />
      )}

      {/* Hotel Review Section */}
      {bookingStep === 'review' && selectedHotel && (
        <HotelReview
          selectedHotel={selectedHotel}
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
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-8">
                Your hotel has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking Reference</span>
                    <span className="font-semibold">TRP-2024-67890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotel</span>
                    <span className="font-semibold">{selectedHotel?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in</span>
                    <span className="font-semibold">{searchData.checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out</span>
                    <span className="font-semibold">{searchData.checkOut}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => {
                    setBookingStep('search')
                    setSelectedHotel(null)
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  Book Another Hotel
                </button>
                <button className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:bg-gray-50">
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

export default Hotel 