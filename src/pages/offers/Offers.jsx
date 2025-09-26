import React, { useState, useEffect } from 'react'
import OffersHero from './components/OffersHero'
import OffersGrid from './components/OffersGrid'
import OffersFilters from './components/OffersFilters'
import OffersCategories from './components/OffersCategories'

function Offers() {
  const [offers, setOffers] = useState([])
  const [filteredOffers, setFilteredOffers] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSort, setSelectedSort] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 })
  const [quickFilters, setQuickFilters] = useState([])

  // Mock data - replace with API call later
  useEffect(() => {
    const mockOffers = [
      {
        id: 1,
        title: 'International Flight Deals',
        subtitle: 'Up to 40% off on international flights',
        description: 'Book your international flights with incredible discounts. Valid for all major airlines and destinations worldwide.',
        discount: '40% OFF',
        originalPrice: '₹85,000',
        discountedPrice: '₹51,000',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop',
        validUntil: '31 Dec 2024',
        code: 'INTL40',
        featured: true,
        category: 'flights',
        tags: ['Popular', 'Limited Time'],
        destinations: ['Bali', 'Thailand', 'Singapore', 'Dubai'],
        airlines: ['Air India', 'Emirates', 'Singapore Airlines'],
        savings: '₹34,000',
        bookings: 1247,
        rating: 4.8
      },
      {
        id: 2,
        title: 'Luxury Hotel Escapes',
        subtitle: 'Premium hotels at budget prices',
        description: 'Experience luxury accommodations at unbeatable prices. From 5-star hotels to boutique resorts.',
        discount: '35% OFF',
        originalPrice: '₹25,000',
        discountedPrice: '₹16,250',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        validUntil: '15 Jan 2025',
        code: 'LUXURY35',
        featured: true,
        category: 'hotels',
        tags: ['Luxury', 'Featured'],
        destinations: ['Goa', 'Kerala', 'Rajasthan', 'Himachal'],
        hotels: ['Taj Hotels', 'Oberoi', 'Leela Palace'],
        savings: '₹8,750',
        bookings: 892,
        rating: 4.9
      },
      {
        id: 3,
        title: 'Goa Beach Package',
        subtitle: 'Complete holiday package with flights & hotel',
        description: 'Complete Goa vacation package including flights, hotel, and activities. Perfect for beach lovers.',
        discount: '25% OFF',
        originalPrice: '₹45,000',
        discountedPrice: '₹33,750',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
        validUntil: '20 Dec 2024',
        code: 'GOA25',
        category: 'packages',
        tags: ['Beach', 'Complete Package'],
        destinations: ['Goa'],
        inclusions: ['Flights', 'Hotel', 'Transfers', 'Activities'],
        savings: '₹11,250',
        bookings: 567,
        rating: 4.7
      },
      {
        id: 4,
        title: 'Railway Special Fares',
        subtitle: 'Book train tickets with instant discounts',
        description: 'Get special discounts on Indian Railways tickets. Valid for all classes and routes.',
        discount: '20% OFF',
        originalPrice: '₹3,500',
        discountedPrice: '₹2,800',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=800&h=600&fit=crop',
        validUntil: '10 Jan 2025',
        code: 'RAIL20',
        category: 'trains',
        tags: ['Transport', 'Instant'],
        destinations: ['All India'],
        classes: ['AC 1st', 'AC 2nd', 'AC 3rd', 'Sleeper'],
        savings: '₹700',
        bookings: 2341,
        rating: 4.6
      },
      {
        id: 5,
        title: 'Bus Travel Offers',
        subtitle: 'Comfortable bus journeys at best prices',
        description: 'Book comfortable bus tickets with premium amenities and guaranteed seats.',
        discount: '15% OFF',
        originalPrice: '₹2,000',
        discountedPrice: '₹1,700',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
        validUntil: '25 Dec 2024',
        code: 'BUS15',
        category: 'buses',
        tags: ['Economy', 'Comfortable'],
        destinations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'],
        operators: ['RedBus', 'Goibibo', 'MakeMyTrip'],
        savings: '₹300',
        bookings: 1892,
        rating: 4.5
      },
      {
        id: 6,
        title: 'City Cab Discounts',
        subtitle: 'Local and intercity cab bookings',
        description: 'Get discounts on local and intercity cab bookings with premium vehicles and drivers.',
        discount: '30% OFF',
        originalPrice: '₹1,500',
        discountedPrice: '₹1,050',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
        validUntil: '5 Jan 2025',
        code: 'CAB30',
        category: 'cabs',
        tags: ['Local', 'Premium'],
        destinations: ['All Cities'],
        vehicles: ['Sedan', 'SUV', 'Luxury', 'Electric'],
        savings: '₹450',
        bookings: 3456,
        rating: 4.8
      },
      {
        id: 7,
        title: 'Cruise Adventures',
        subtitle: 'Luxury cruise packages with amazing deals',
        description: 'Experience luxury cruising with all-inclusive packages and premium amenities.',
        discount: '45% OFF',
        originalPrice: '₹1,20,000',
        discountedPrice: '₹66,000',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
        validUntil: '30 Dec 2024',
        code: 'CRUISE45',
        featured: true,
        category: 'cruises',
        tags: ['Premium', 'Luxury'],
        destinations: ['Mediterranean', 'Caribbean', 'Alaska', 'Europe'],
        cruiseLines: ['Royal Caribbean', 'Norwegian', 'Carnival'],
        savings: '₹54,000',
        bookings: 234,
        rating: 4.9
      },
      {
        id: 8,
        title: 'Visa Services',
        subtitle: 'Quick and easy visa processing',
        description: 'Fast and reliable visa processing services with expert assistance and guaranteed approval.',
        discount: '20% OFF',
        originalPrice: '₹8,000',
        discountedPrice: '₹6,400',
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop',
        validUntil: '15 Jan 2025',
        code: 'VISA20',
        category: 'visa',
        tags: ['Service', 'Fast'],
        destinations: ['USA', 'UK', 'Canada', 'Australia', 'Schengen'],
        services: ['Tourist Visa', 'Business Visa', 'Student Visa'],
        savings: '₹1,600',
        bookings: 678,
        rating: 4.7
      }
    ]

    setOffers(mockOffers)
    setFilteredOffers(mockOffers)
    setIsLoading(false)
  }, [])

  // Filter offers based on category, search, and sort
  useEffect(() => {
    let filtered = offers

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(offer => offer.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(offer => 
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.destinations.some(dest => dest.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Filter by quick filters
    if (quickFilters.length > 0) {
      filtered = filtered.filter(offer => {
        if (quickFilters.includes('featured') && !offer.featured) return false
        if (quickFilters.includes('limited-time') && !offer.tags.includes('Limited Time')) return false
        if (quickFilters.includes('new-arrivals') && !offer.tags.includes('New')) return false
        return true
      })
    }

    // Filter by price range
    filtered = filtered.filter(offer => {
      const price = parseInt(offer.discountedPrice.replace(/[^\d]/g, ''))
      return price >= priceRange.min && price <= priceRange.max
    })

    // Sort offers
    switch (selectedSort) {
      case 'featured':
        filtered = filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
      case 'highest-discount':
        filtered = filtered.sort((a, b) => parseInt(b.discount) - parseInt(a.discount))
        break
      case 'lowest-price':
        filtered = filtered.sort((a, b) => parseInt(a.discountedPrice.replace(/[^\d]/g, '')) - parseInt(b.discountedPrice.replace(/[^\d]/g, '')))
        break
      case 'most-popular':
        filtered = filtered.sort((a, b) => b.bookings - a.bookings)
        break
      case 'highest-rated':
        filtered = filtered.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    setFilteredOffers(filtered)
  }, [offers, selectedCategory, searchQuery, selectedSort, quickFilters, priceRange])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
  }

  const handleSortChange = (sort) => {
    setSelectedSort(sort)
  }

  const handleSearchChange = (query) => {
    setSearchQuery(query)
  }

  const handlePriceRangeChange = (range) => {
    setPriceRange(range)
  }

  const handleQuickFilterToggle = (filterId) => {
    setQuickFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    )
  }

  const handleClearFilters = () => {
    setSelectedCategory('all')
    setSelectedSort('featured')
    setSearchQuery('')
    setQuickFilters([])
    setPriceRange({ min: 0, max: 100000 })
  }

  return (
    <div className="min-h-screen bg-white">
      <OffersHero 
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <OffersCategories 
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <OffersFilters 
              selectedSort={selectedSort}
              onSortChange={handleSortChange}
              priceRange={priceRange}
              onPriceRangeChange={handlePriceRangeChange}
              quickFilters={quickFilters}
              onQuickFilterToggle={handleQuickFilterToggle}
              onClearFilters={handleClearFilters}
            />
          </div>
          
          <div className="lg:col-span-3">
            <OffersGrid 
              offers={filteredOffers}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Offers 