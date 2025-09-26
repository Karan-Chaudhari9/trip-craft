import React, { useState, useEffect } from 'react'
import FlightCard from './FlightCard'

function FlightResults({ flights, filters, sortBy, onSelectFlight }) {
  const [selectedFlights, setSelectedFlights] = useState([])
  const [showComparison, setShowComparison] = useState(false)
  const [selectedDate, setSelectedDate] = useState('Thu, Aug 7')
  const [selectedSort, setSelectedSort] = useState('cheapest')
  const [filteredFlights, setFilteredFlights] = useState(flights)

  // Filter flights based on current filters
  useEffect(() => {
    let filtered = [...flights]

    // Price range filter
    if (filters.priceRange && filters.priceRange.length === 2) {
      filtered = filtered.filter(flight => 
        flight.price >= filters.priceRange[0] && flight.price <= filters.priceRange[1]
      )
    }

    // Airlines filter
    if (filters.airlines && filters.airlines.length > 0) {
      filtered = filtered.filter(flight => filters.airlines.includes(flight.airline))
    }

    // Stops filter
    if (filters.stops && filters.stops !== 'all') {
      if (filters.stops === 'direct') {
        filtered = filtered.filter(flight => flight.stops === 0)
      } else if (filters.stops === '1-stop') {
        filtered = filtered.filter(flight => flight.stops === 1)
      } else if (filters.stops === '2+stops') {
        filtered = filtered.filter(flight => flight.stops >= 2)
      }
    }

    // Departure time filter
    if (filters.departureTime && filters.departureTime !== 'all') {
      filtered = filtered.filter(flight => {
        const hour = parseInt(flight.departure.split(':')[0])
        let timeRange
        switch (filters.departureTime) {
          case 'early':
            timeRange = [6, 9]
            break
          case 'morning':
            timeRange = [9, 12]
            break
          case 'afternoon':
            timeRange = [12, 18]
            break
          case 'evening':
            timeRange = [18, 21]
            break
          case 'night':
            timeRange = [21, 24]
            break
          default:
            timeRange = [0, 24]
        }
        return hour >= timeRange[0] && hour < timeRange[1]
      })
    }

    // Arrival time filter
    if (filters.arrivalTime && filters.arrivalTime !== 'all') {
      filtered = filtered.filter(flight => {
        const hour = parseInt(flight.arrival.split(':')[0])
        let timeRange
        switch (filters.arrivalTime) {
          case 'early':
            timeRange = [6, 9]
            break
          case 'morning':
            timeRange = [9, 12]
            break
          case 'afternoon':
            timeRange = [12, 18]
            break
          case 'evening':
            timeRange = [18, 21]
            break
          case 'night':
            timeRange = [21, 24]
            break
          default:
            timeRange = [0, 24]
        }
        return hour >= timeRange[0] && hour < timeRange[1]
      })
    }

    // Additional filters
    if (filters.refundable) {
      filtered = filtered.filter(flight => flight.features.includes('refundable'))
    }
    if (filters.directFlights) {
      filtered = filtered.filter(flight => flight.stops === 0)
    }
    if (filters.mealIncluded) {
      filtered = filtered.filter(flight => flight.features.includes('meals'))
    }
    if (filters.wifiAvailable) {
      filtered = filtered.filter(flight => flight.features.includes('wifi'))
    }

    setFilteredFlights(filtered)
  }, [flights, filters])

  // Sort flights based on current sort
  const sortedFlights = [...filteredFlights].sort((a, b) => {
    switch (selectedSort) {
      case 'cheapest':
        return a.price - b.price
      case 'non-stop':
        return (b.stops === 0 ? 1 : 0) - (a.stops === 0 ? 1 : 0)
      case 'preferred':
        return b.rating - a.rating
      case 'duration':
        return parseInt(a.duration.split('h')[0]) - parseInt(b.duration.split('h')[0])
      case 'departure':
        return a.departure.localeCompare(b.departure)
      case 'airline':
        return a.airline.localeCompare(b.airline)
      default:
        return a.price - b.price
    }
  })

  const handleFlightSelect = (flight) => {
    onSelectFlight(flight)
  }

  const handleFlightCompare = (flight) => {
    setSelectedFlights(prev => {
      const isSelected = prev.find(f => f.id === flight.id)
      if (isSelected) {
        return prev.filter(f => f.id !== flight.id)
      } else {
        return [...prev, flight]
      }
    })
  }

  const handleDateSelect = (dateOption) => {
    setSelectedDate(dateOption.date)
    // Update all date options to reflect new selection
    const updatedDateOptions = dateOptions.map(option => ({
      ...option,
      selected: option.date === dateOption.date,
      lowest: option.date === 'Tue, Aug 12' // Keep lowest indicator
    }))
    // Here you would typically trigger a new search for the selected date
    console.log('Selected date:', dateOption.date)
    console.log('Updated date options:', updatedDateOptions)
  }

  const handleSortChange = (sortType) => {
    setSelectedSort(sortType)
    console.log('Sort changed to:', sortType)
  }

  const getPriceStats = () => {
    if (sortedFlights.length === 0) return { minPrice: 0, maxPrice: 0, avgPrice: 0 }
    
    const prices = sortedFlights.map(f => f.price)
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const avgPrice = Math.round(prices.reduce((sum, price) => sum + price, 0) / prices.length)
    
    return { minPrice, maxPrice, avgPrice }
  }

  const priceStats = getPriceStats()

  const dateOptions = [
    { date: 'Wed, Aug 6', price: '₹5,705' },
    { date: 'Thu, Aug 7', price: '₹5,596', selected: selectedDate === 'Thu, Aug 7' },
    { date: 'Fri, Aug 8', price: '₹6,690' },
    { date: 'Sat, Aug 9', price: '₹6,583' },
    { date: 'Sun, Aug 10', price: '₹7,257' },
    { date: 'Mon, Aug 11', price: '₹5,596' },
    { date: 'Tue, Aug 12', price: '₹4,918', lowest: true },
    { date: 'Wed, Aug 13', price: '₹5,855' }
  ]

  const sortOptions = [
    { 
      type: 'cheapest', 
      label: 'CHEAPEST', 
      price: '₹6,690', 
      duration: '02h 55m', 
      active: selectedSort === 'cheapest',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    },
    { 
      type: 'non-stop', 
      label: 'NON STOP FIRST', 
      price: '₹6,690', 
      duration: '02h 55m', 
      active: selectedSort === 'non-stop',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    { 
      type: 'preferred', 
      label: 'YOU MAY PREFER', 
      price: '₹6,690', 
      duration: '02h 55m', 
      active: selectedSort === 'preferred',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    },
    { 
      type: 'other', 
      label: 'OTHER SORT', 
      price: '', 
      duration: '', 
      active: selectedSort === 'other',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      )
    }
  ]

  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
              Flights from {flights[0]?.departureCode || 'DEL'} to {flights[0]?.arrivalCode || 'BOM'}
            </h2>
            <p className="text-sm text-gray-600">
              Found <span className="font-semibold text-blue-600">{sortedFlights.length}</span> flights
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Sort Info */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              <span className="hidden sm:inline">
                {selectedSort === 'cheapest' ? 'Price (Low to High)' : 
                selectedSort === 'non-stop' ? 'Non-stop First' :
                selectedSort === 'preferred' ? 'Recommended' :
                selectedSort === 'duration' ? 'Duration (Shortest)' :
                selectedSort === 'departure' ? 'Departure Time' :
                selectedSort === 'airline' ? 'Airline Name' : 'Price'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        {sortedFlights.length > 0 && (
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-lg font-bold text-blue-600">₹{priceStats.minPrice.toLocaleString()}</div>
              <div className="text-xs text-gray-600">Lowest Price</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-lg font-bold text-green-600">{sortedFlights.filter(f => f.stops === 0).length}</div>
              <div className="text-xs text-gray-600">Non-stop</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-lg font-bold text-purple-600">₹{priceStats.avgPrice.toLocaleString()}</div>
              <div className="text-xs text-gray-600">Average</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="text-lg font-bold text-orange-600">{sortedFlights.length}</div>
              <div className="text-xs text-gray-600">Total Flights</div>
            </div>
          </div>
        )}
      </div>

      {/* Promotional Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Enjoy 3% myCash</div>
              <div className="text-xs opacity-90">MakeMyTrip ICICI Bank Credit Card</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Get 10% Discount</div>
              <div className="text-xs opacity-90">Air India child tickets</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">VISA Card</div>
              <div className="text-xs opacity-90">Get free seat</div>
            </div>
          </div>
        </div>
      </div>

      {/* Date Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Select Date</h3>
          <div className="flex space-x-2">
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {dateOptions.map((item, index) => (
            <div
              key={index}
              onClick={() => handleDateSelect(item)}
              className={`flex-shrink-0 rounded-lg p-3 border-2 cursor-pointer transition-all duration-200 ${
                item.selected 
                  ? 'border-blue-500 bg-blue-50' 
                  : item.lowest
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`text-sm font-medium ${
                item.selected ? 'text-blue-600' : item.lowest ? 'text-green-600' : 'text-gray-700'
              }`}>
                {item.date}
              </div>
              <div className={`text-xs ${
                item.selected ? 'text-blue-500' : item.lowest ? 'text-green-500' : 'text-gray-500'
              }`}>
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {sortOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSortChange(option.type)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                option.active 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`font-semibold text-sm ${
                option.active ? 'text-blue-600' : 'text-gray-700'
              }`}>
                {option.label}
              </div>
              {option.price && (
                <div className={`text-xs ${
                  option.active ? 'text-blue-500' : 'text-gray-500'
                }`}>
                  {option.price} | {option.duration}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Flight Cards */}
      {sortedFlights.length > 0 ? (
        <div className="space-y-4">
          {sortedFlights.map((flight, index) => (
            <div
              key={flight.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FlightCard
                flight={flight}
                onSelect={handleFlightSelect}
                onCompare={handleFlightCompare}
                isSelected={selectedFlights.find(f => f.id === flight.id)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Flights Found</h3>
          <p className="text-gray-600 mb-6">
            We couldn't find any flights matching your criteria. Try adjusting your filters or search for a different date.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300">
              Modify Search
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium transition-all duration-300">
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Load More Button */}
      {sortedFlights.length > 0 && (
        <div className="text-center mt-8">
          <button className="bg-white border-2 border-blue-500 text-blue-500 px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-blue-50">
            Load More Flights
          </button>
        </div>
      )}
    </div>
  )
}

export default FlightResults 