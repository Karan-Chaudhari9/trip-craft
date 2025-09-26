import React from 'react'

function TrustedPartners() {
  const partners = [
    {
      id: 1,
      name: 'Air India',
      logo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=200&h=100&fit=crop',
      category: 'Airlines'
    },
    {
      id: 2,
      name: 'Taj Hotels',
      logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=100&fit=crop',
      category: 'Hotels'
    },
    {
      id: 3,
      name: 'Indian Railways',
      logo: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d7117?w=200&h=100&fit=crop',
      category: 'Transport'
    },
    {
      id: 4,
      name: 'Ola Cabs',
      logo: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=100&fit=crop',
      category: 'Transport'
    },
    {
      id: 5,
      name: 'Royal Caribbean',
      logo: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&h=100&fit=crop',
      category: 'Cruises'
    },
    {
      id: 6,
      name: 'Visa Services',
      logo: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=100&fit=crop',
      category: 'Services'
    }
  ]

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-3">
            <span className="font-medium">Trusted</span>{' '}
            <span className="text-blue-600 font-medium">Partners</span>{' '}
            <span className="font-medium">Worldwide</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm">
            We partner with the world's leading travel brands to provide you with the best experiences
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-10">
          {partners.map((partner, index) => (
            <div
              key={partner.id}
              className="group relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-4 border border-slate-100"
            >
              {/* Partner Logo */}
              <div className="relative h-16 mb-3 overflow-hidden rounded">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </div>

              {/* Partner Info */}
              <div className="text-center">
                <h3 className="text-sm font-medium text-slate-900 mb-2">{partner.name}</h3>
                <span className="inline-block bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                  {partner.category}
                </span>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-blue-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              number: '500+',
              label: 'Global Partners'
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              number: '24/7',
              label: 'Support Available'
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              ),
              number: '99%',
              label: 'Satisfaction Rate'
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              number: '10+',
              label: 'Years Experience'
            }
          ].map((stat, index) => (
            <div
              key={index}
              className=""
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full mb-3 text-blue-600">
                {stat.icon}
              </div>
              <div className="text-2xl font-semibold text-slate-900 mb-1">{stat.number}</div>
              <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div> */}

        {/* Become a Partner CTA */}
        <div className="text-center mt-10">
          <div className="bg-slate-50 rounded-xl p-6 max-w-2xl mx-auto border border-slate-100">
            <h3 className="text-xl font-medium text-slate-900 mb-3">Become Our Partner</h3>
            <p className="text-slate-600 mb-4 text-sm">
              Join our network of trusted partners and grow your business with us
            </p>
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg transition-colors duration-200 font-medium text-sm">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustedPartners 