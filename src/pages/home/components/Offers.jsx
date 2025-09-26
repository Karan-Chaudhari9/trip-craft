import React, { useState, useEffect } from 'react'

function Offers() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const offers = [
    {
      id: 1,
      title: 'International Flight Deals',
      subtitle: 'Up to 40% off on international flights',
      description: 'Book your international flights with incredible discounts. Valid for all major airlines and destinations worldwide.',
      discount: '40% OFF',
      originalPrice: '₹85,000',
      discountedPrice: '₹51,000',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop',
      validUntil: '31 Dec 2024',
      code: 'INTL40',
      featured: true,
      tag: 'Popular',
      category: 'flights',
      destinations: ['Bali', 'Thailand', 'Singapore', 'Dubai'],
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
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
      validUntil: '15 Jan 2025',
      code: 'LUXURY35',
      tag: 'Luxury',
      category: 'hotels',
      destinations: ['Goa', 'Kerala', 'Rajasthan', 'Himachal'],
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
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
      validUntil: '20 Dec 2024',
      code: 'GOA25',
      tag: 'Beach',
      category: 'packages',
      destinations: ['Goa'],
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
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=600&h=400&fit=crop',
      validUntil: '10 Jan 2025',
      code: 'RAIL20',
      tag: 'Transport',
      category: 'trains',
      destinations: ['All India'],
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
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=600&h=400&fit=crop',
      validUntil: '25 Dec 2024',
      code: 'BUS15',
      tag: 'Economy',
      category: 'buses',
      destinations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'],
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
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop',
      validUntil: '5 Jan 2025',
      code: 'CAB30',
      tag: 'Local',
      category: 'cabs',
      destinations: ['All Cities'],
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
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
      validUntil: '30 Dec 2024',
      code: 'CRUISE45',
      featured: true,
      tag: 'Premium',
      category: 'cruises',
      destinations: ['Mediterranean', 'Caribbean', 'Alaska', 'Europe'],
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
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop',
      validUntil: '15 Jan 2025',
      code: 'VISA20',
      tag: 'Service',
      category: 'visa',
      destinations: ['USA', 'UK', 'Canada', 'Australia', 'Schengen'],
      savings: '₹1,600',
      bookings: 678,
      rating: 4.7
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(offers.length / 3))
    }, 4000)
    return () => clearInterval(interval)
  }, [offers.length])

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-3">
            <span className="font-medium">Exclusive</span>{' '}
            <span className="text-blue-600 font-medium">Travel</span>{' '}
            <span className="font-medium">Offers</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm">
            Discover incredible deals and discounts on flights, hotels, and travel packages
          </p>
        </div>

        {/* Offers Carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(offers.length / 3) }, (_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {offers.slice(slideIndex * 3, slideIndex * 3 + 3).map((offer, index) => (
                    <div
                      key={offer.id}
                      className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 overflow-hidden"
                    >
                      {/* Image */}
                      <div className="relative h-32 overflow-hidden">
                        <img
                          src={offer.image}
                          alt={offer.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                        
                        {/* Discount Badge */}
                        <div className="absolute top-2 left-2">
                          <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold">
                            {offer.discount}
                          </span>
                        </div>

                        {/* Tag */}
                        <div className="absolute top-2 right-2">
                          <span className="bg-white/90 backdrop-blur-sm text-slate-700 px-2 py-1 rounded text-xs font-medium">
                            {offer.tag}
                          </span>
                        </div>

                        {/* Featured Badge */}
                        {offer.featured && (
                          <div className="absolute bottom-2 left-2">
                            <span className="bg-blue-400 text-slate-900 px-2 py-1 rounded text-xs font-medium flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              Featured
                            </span>
                          </div>
                        )}

                        {/* Rating */}
                        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded px-2 py-1 flex items-center space-x-1">
                          <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-xs font-medium text-slate-800">{offer.rating}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <h3 className="text-base font-semibold text-slate-900 mb-1 line-clamp-1">{offer.title}</h3>
                        <p className="text-slate-600 mb-2 text-sm line-clamp-1">{offer.subtitle}</p>
                        
                        {/* Destinations */}
                        <div className="mb-2">
                          <div className="flex flex-wrap gap-1">
                            {offer.destinations.slice(0, 2).map((dest, index) => (
                              <span key={index} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                                {dest}
                              </span>
                            ))}
                            {offer.destinations.length > 2 && (
                              <span className="text-xs text-slate-500">+{offer.destinations.length - 2} more</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-xs text-slate-500">
                            Valid until: {offer.validUntil}
                          </div>
                          <div className="bg-slate-100 px-2 py-1 rounded">
                            <span className="text-xs font-mono font-medium text-slate-800">{offer.code}</span>
                          </div>
                        </div>

                        {/* Savings */}
                        <div className="mb-3">
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-medium">
                            Save {offer.savings}
                          </span>
                        </div>

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors duration-200 font-medium text-sm">
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(offers.length / 3) }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-blue-600 scale-125' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + Math.ceil(offers.length / 3)) % Math.ceil(offers.length / 3))}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-sm hover:bg-white transition-all duration-300"
          >
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % Math.ceil(offers.length / 3))}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-sm hover:bg-white transition-all duration-300"
          >
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* View All Offers Button */}
        <div className="text-center mt-8">
          <a 
            href="/offers"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-colors duration-200 font-medium text-sm inline-flex items-center space-x-2"
          >
            <span>View All Offers</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Offers