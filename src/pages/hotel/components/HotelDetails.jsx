import React, { useState } from 'react'

function HotelDetails({ hotel, searchData, onBack, onProceedToBooking }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [selectedRoomType, setSelectedRoomType] = useState(null)

  const tabs = [
    { id: 'overview', label: 'OVERVIEW' },
    { id: 'rooms', label: 'ROOMS' },
    { id: 'location', label: 'LOCATION' },
    { id: 'property-rules', label: 'PROPERTY RULES' },
    { id: 'user-reviews', label: 'USER REVIEWS' },
    { id: 'similar-properties', label: 'SIMILAR PROPERTIES' }
  ]

  const handleRoomSelect = (room, packageOption) => {
    setSelectedRoom(room)
    setSelectedPackage(packageOption)
  }

  const handleRoomTypeSelect = (roomType) => {
    setSelectedRoomType(roomType)
  }

  const handleProceedToBooking = () => {
    if (selectedRoom && selectedPackage) {
      onProceedToBooking()
    }
  }

  const handleBookNow = (roomType, packageOption) => {
    setSelectedRoomType(roomType)
    setSelectedRoom(roomType)
    setSelectedPackage(packageOption)
    onProceedToBooking()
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
                value={`${hotel.name}, ${hotel.location}, Goa`}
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

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="text-sm text-gray-600">
            Home &gt; Hotels In Goa &gt; {hotel.name}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Hotel Details */}
          <div className="flex-1">
            {/* Hotel Header */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
                  <div className="flex items-center space-x-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < hotel.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-sm text-gray-600">({hotel.reviews} reviews)</span>
                  </div>
                  <p className="text-gray-600">{hotel.address}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">₹{hotel.price.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">per night</div>
                </div>
              </div>
            </div>

            {/* Hotel Images */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  {hotel.images.slice(1, 3).map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${hotel.name} ${index + 2}`}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2">
                  <span className="text-sm text-gray-600">+{hotel.photos.property} Property Photos</span>
                  <span className="text-sm text-gray-600">•</span>
                  <span className="text-sm text-gray-600">+{hotel.photos.guest} Guest Photos</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All Photos
                </button>
              </div>
            </div>

            {/* Hotel Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">About {hotel.name}</h3>
              <p className="text-gray-600 mb-4">
                Located just {hotel.distance}, this well-appointed hotel offers contemporary amenities and a welcoming ambiance. 
                Perfect for both leisure and business travelers, the hotel features modern rooms with all essential comforts.
              </p>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Read more
              </button>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Amenities</h3>
                <span className="text-sm text-gray-600">Amenities rated 4.5 by guests</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium mt-4">
                + More Amenities
              </button>
            </div>

            {/* Login Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Login to unlock deals & manage your bookings!
              </h3>
              <div className="flex items-center space-x-4">
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200">
                  LOGIN NOW
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Info */}
          <div className="lg:w-80">
            {/* Room Package */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Day Use Room</h3>
              <p className="text-sm text-gray-600 mb-4">9 AM to 5 PM, Check-in and Check-out on same day</p>
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm text-gray-600">Fits 2 Adults</span>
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
              <div className="mb-4">
                <div className="text-2xl font-bold text-blue-600">₹{hotel.price.toLocaleString()}</div>
                <div className="text-sm text-gray-500">+ ₹360 taxes & fees</div>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-200 mb-2">
                BOOK THIS NOW
              </button>
              <button className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium">
                33 More Options
              </button>
            </div>

            {/* Rating */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{hotel.reviewScore}</div>
              <div className="text-sm text-gray-600 mb-2">Excellent ({hotel.userReviews.total} ratings)</div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                All Reviews
              </button>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span className="text-sm font-medium text-gray-900">{hotel.location}</span>
              </div>
              <div className="text-sm text-gray-600 mb-2">{hotel.distance}</div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                See on Map
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-6">
          <div className="flex space-x-8 px-6 py-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-2'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-6 p-6">
          {activeTab === 'overview' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hotel Overview</h3>
              <p className="text-gray-600">
                {hotel.name} offers a perfect blend of comfort and luxury. Located in the heart of {hotel.location}, 
                this property provides easy access to local attractions and amenities.
              </p>
            </div>
          )}

          {activeTab === 'rooms' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Rooms</h3>
              <div className="space-y-6">
                {hotel.roomTypes.map((room) => (
                  <div key={room.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{room.name}</h4>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <span>{room.size}</span>
                          <span>{room.view}</span>
                          <span>{room.bed}</span>
                          <span>{room.bathroom}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-600">₹{room.price.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">per night</div>
                      </div>
                    </div>
                    
                    {/* Room Packages */}
                    <div className="space-y-4 mb-4">
                      {room.packages.map((packageOption, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h5 className="font-semibold text-gray-900">{packageOption.name}</h5>
                              {packageOption.badge && (
                                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded mt-1">
                                  {packageOption.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-blue-600">₹{packageOption.price.toLocaleString()}</div>
                              {packageOption.originalPrice > packageOption.price && (
                                <div className="text-sm text-gray-500 line-through">₹{packageOption.originalPrice.toLocaleString()}</div>
                              )}
                            </div>
                          </div>
                          
                          {/* Package Inclusions */}
                          <div className="space-y-2 mb-4">
                            {packageOption.inclusions.map((inclusion, idx) => (
                              <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{inclusion}</span>
                              </div>
                            ))}
                          </div>
                          
                          <button 
                            onClick={() => handleBookNow(room, packageOption)}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-all duration-200"
                          >
                            Book Now
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {room.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      More Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'location' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Location & Nearby</h3>
              <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Restaurants</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>• Local Restaurant (0.5 km)</div>
                    <div>• Beach Cafe (1.2 km)</div>
                    <div>• Fine Dining (2.1 km)</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Other Landmarks</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>• {hotel.distance}</div>
                    <div>• Shopping Center (1.5 km)</div>
                    <div>• Bus Station (0.8 km)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'property-rules' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Rules</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Check-in: {hotel.propertyRules.checkIn}</span>
                  <span className="text-sm text-gray-600">Check-out: {hotel.propertyRules.checkOut}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">COUPLE FRIENDLY</span>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Unmarried couples/guests with Local IDs are allowed.</li>
                    <li>• Primary Guest should be atleast {hotel.propertyRules.primaryGuestAge} years of age.</li>
                    <li>• {hotel.propertyRules.acceptedIds.join(', ')} are accepted as ID proof(s)</li>
                    <li>• Pets are not allowed</li>
                  </ul>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                    Must Read Rules
                  </button>
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                    Guest Profile
                  </button>
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                    ID Proof Related
                  </button>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Read All Property Rules
                </button>
              </div>
            </div>
          )}

          {activeTab === 'user-reviews' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Rating & Reviews</h3>
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-600 text-white p-4 rounded-lg">
                  <div className="text-2xl font-bold">{hotel.reviewScore}</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">Excellent</div>
                  <div className="text-sm text-gray-600">{hotel.userReviews.total} Ratings, {hotel.userReviews.total} Reviews</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Excellent</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(hotel.userReviews.excellent / hotel.userReviews.total) * 100}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-600">{hotel.userReviews.excellent}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Very Good</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(hotel.userReviews.veryGood / hotel.userReviews.total) * 100}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-600">{hotel.userReviews.veryGood}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Good</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(hotel.userReviews.good / hotel.userReviews.total) * 100}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-600">{hotel.userReviews.good}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'similar-properties' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Similar Properties</h3>
              <p className="text-gray-600">No similar properties available at the moment.</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              <div>Check-in: {hotel.propertyRules.checkIn} | Check-out: {hotel.propertyRules.checkOut}</div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Back
            </button>
            <button
              onClick={handleProceedToBooking}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200"
            >
              Proceed to Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelDetails 