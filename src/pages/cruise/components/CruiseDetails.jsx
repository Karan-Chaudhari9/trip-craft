import React, { useState } from 'react'

function CruiseDetails({ cruise, onBookNow, formatPrice, onBack }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedCabin, setSelectedCabin] = useState(null)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { id: 'itinerary', label: 'Itinerary', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3' },
    { id: 'ship', label: 'Ship Info', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { id: 'activities', label: 'Activities', icon: 'M13 10V3L4 14h7v7l9-11h-7z' }
  ]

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
                <h1 className="text-2xl font-bold text-gray-900">{cruise.name}</h1>
                <p className="text-gray-600">{cruise.cruiseLine} • {cruise.duration}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="ml-1 text-sm font-medium text-gray-900">{cruise.rating}</span>
                <span className="ml-1 text-sm text-gray-500">({cruise.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                        </svg>
                        <span>{tab.label}</span>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Ship Image */}
                    <div className="relative h-64 rounded-xl overflow-hidden">
                      <img
                        src={cruise.shipImage}
                        alt={cruise.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-xl font-bold">{cruise.name}</h3>
                        <p className="text-sm opacity-90">{cruise.cruiseLine}</p>
                      </div>
                    </div>

                    {/* Route Map */}
                    <div className="relative h-48 rounded-xl overflow-hidden">
                      <img
                        src={cruise.routeImage}
                        alt="Cruise Route"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute top-4 left-4 text-white">
                        <h4 className="font-semibold">Route</h4>
                        <p className="text-sm opacity-90">{cruise.departurePort} → {cruise.arrivalPort}</p>
                      </div>
                    </div>

                    {/* Ship Highlights */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Ship Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {cruise.shipHighlights.map((highlight, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-sm text-gray-700">{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'itinerary' && (
                  <div className="space-y-4">
                    {cruise.itinerary.map((day, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                            {day.day}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{day.port}</h4>
                          <p className="text-sm text-gray-600">{day.time}</p>
                          {day.boardTime && (
                            <p className="text-xs text-gray-500">Board by: {day.boardTime}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'ship' && (
                  <div className="space-y-6">
                    <div className="relative h-64 rounded-xl overflow-hidden">
                      <img
                        src={cruise.shipImage}
                        alt={cruise.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">About {cruise.name}</h4>
                      <p className="text-gray-700 leading-relaxed">
                        The {cruise.name} is a magnificent cruise ship that offers an unparalleled experience for families, 
                        adults, and kids alike. With 11 decks overflowing with restaurants, pools, recreation, and more, 
                        this ship provides the perfect setting for families to reconnect, adults to recharge, and kids 
                        to immerse themselves in fantastical worlds.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'activities' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cruise.activities.map((activity, index) => (
                      <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                        <div className="h-32">
                          <img
                            src={activity.image}
                            alt={activity.category}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-semibold text-gray-900 mb-2">{activity.category}</h4>
                          <p className="text-sm text-gray-600">{activity.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:w-96">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cabin Types</h3>
              
              <div className="space-y-4 mb-6">
                {cruise.cabinTypes.map((cabin) => (
                  <div
                    key={cabin.type}
                    className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                      selectedCabin?.type === cabin.type
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedCabin(cabin)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{cabin.type}</h4>
                      <span className="text-lg font-bold text-gray-900">{formatPrice(cabin.price)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{cabin.description}</p>
                    <div className="space-y-1">
                      {cabin.features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {selectedCabin && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Selected Cabin</h4>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">{selectedCabin.type}</span>
                        <span className="text-lg font-bold text-gray-900">{formatPrice(selectedCabin.price)}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{selectedCabin.description}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onBookNow(selectedCabin)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
                  >
                    Book Now
                  </button>
                </div>
              )}

              {/* Price Summary */}
              <div className="border-t border-gray-200 pt-4 mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Price Summary</h4>
                <div className="space-y-2">
                  {Object.entries(cruise.price).map(([type, price]) => (
                    <div key={type} className="flex justify-between text-sm">
                      <span className="text-gray-600 capitalize">{type}</span>
                      <span className="font-medium text-gray-900">{formatPrice(price)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span className="font-medium text-gray-900">Included</span>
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

export default CruiseDetails 