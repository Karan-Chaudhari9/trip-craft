import React from 'react'

function Services() {
  const services = [
    {
      id: 1,
      title: 'Flight Booking',
      subtitle: 'Domestic & International',
      description: 'Book flights with instant confirmation and best price guarantee',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
      features: ['Instant Confirmation', 'Best Price Guarantee', '24/7 Support'],
      color: 'from-blue-500 to-blue-600',
      buttonColor: 'bg-blue-50 hover:bg-blue-100 text-blue-600 border-blue-200'
    },
    {
      id: 2,
      title: 'Hotel Reservations',
      subtitle: 'Luxury to Budget',
      description: 'Find perfect accommodations from luxury hotels to cozy homestays',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      features: ['Verified Properties', 'Free Cancellation', 'Best Rates'],
      color: 'from-blue-500 to-blue-600',
      buttonColor: 'bg-blue-50 hover:bg-blue-100 text-blue-600 border-blue-200'
    },
    {
      id: 3,
      title: 'Adventure Tours',
      subtitle: 'Thrilling Experiences',
      description: 'Experience curated adventure tours with expert guides',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      features: ['Expert Guides', 'Safety First', 'Unique Experiences'],
      color: 'from-green-500 to-green-600',
      buttonColor: 'bg-green-50 hover:bg-green-100 text-green-600 border-green-200'
    },
    {
      id: 4,
      title: 'Visa Services',
      subtitle: 'Quick & Reliable',
      description: 'Get visa processed efficiently with expert assistance',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
      features: ['Fast Processing', 'Documentation Help', 'Success Guarantee'],
      color: 'from-purple-500 to-purple-600',
      buttonColor: 'bg-purple-50 hover:bg-purple-100 text-purple-600 border-purple-200'
    },
    {
      id: 5,
      title: 'Cruise Packages',
      subtitle: 'Luxury at Sea',
      description: 'Discover amazing cruise destinations with premium amenities',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
      features: ['Luxury Amenities', 'All-Inclusive', 'Premium Service'],
      color: 'from-indigo-500 to-indigo-600',
      buttonColor: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border-indigo-200'
    },
    {
      id: 6,
      title: 'Car Rentals',
      subtitle: 'Freedom to Explore',
      description: 'Rent cars for your journey with flexible booking options',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
      features: ['Flexible Booking', 'Wide Selection', '24/7 Support'],
      color: 'from-red-500 to-red-600',
      buttonColor: 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200'
    },
    {
      id: 7,
      title: 'Travel Insurance',
      subtitle: 'Peace of Mind',
      description: 'Comprehensive travel insurance for worry-free journeys',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      features: ['Comprehensive Coverage', '24/7 Assistance', 'Quick Claims'],
      color: 'from-emerald-500 to-emerald-600',
      buttonColor: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border-emerald-200'
    },
    {
      id: 8,
      title: 'Corporate Travel',
      subtitle: 'Business Solutions',
      description: 'Specialized travel solutions for corporate clients',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
        </svg>
      ),
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
      features: ['Dedicated Manager', 'Cost Optimization', 'Reporting Tools'],
      color: 'from-slate-500 to-slate-600',
      buttonColor: 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
    }
  ]

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-3">
            <span className="font-medium">Our</span>{' '}
            <span className="text-blue-600 font-medium">Premium</span>{' '}
            <span className="font-medium">Services</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm">
            Experience world-class travel services designed to make your journey unforgettable
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100"
            >
              {/* Background Image */}
              <div className="relative h-32 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Icon Overlay */}
                <div className="absolute top-3 right-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${service.color} text-white shadow-lg`}>
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">{service.title}</h3>
                  <p className="text-xs text-blue-600 font-medium mb-2">{service.subtitle}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-1.5 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                      <span className="text-slate-700 text-xs font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className={`w-full ${service.buttonColor} py-2 px-3 rounded-lg transition-all duration-200 font-medium text-sm border`}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { 
              number: '50K+', 
              label: 'Happy Travelers', 
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              )
            },
            { 
              number: '100+', 
              label: 'Destinations', 
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )
            },
            { 
              number: '24/7', 
              label: 'Support', 
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )
            },
            { 
              number: '98%', 
              label: 'Satisfaction Rate', 
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              )
            }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white rounded-xl p-6 border border-slate-100 hover:shadow-md transition-all duration-300"
            >
              <div className="text-blue-600 mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-2xl font-semibold text-blue-600 mb-1">{stat.number}</div>
              <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="text-center mt-10">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 max-w-2xl mx-auto border border-blue-200">
            <h3 className="text-xl font-medium text-slate-900 mb-3">Need Custom Travel Solutions?</h3>
            <p className="text-slate-600 mb-4 text-sm">
              Our travel experts are here to create personalized experiences just for you
            </p>
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg transition-colors duration-200 font-medium text-sm">
              Contact Our Experts
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services 