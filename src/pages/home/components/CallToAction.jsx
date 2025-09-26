import React from 'react'

function CallToAction() {
  return (
    <section className="relative py-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop"
          alt="Adventure background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
            <span className="font-medium">Ready to</span>{' '}
            <span className="text-blue-400 font-medium">Explore</span>{' '}
            <span className="font-medium">the World?</span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who have already discovered their perfect adventure with Trip Craft
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8">
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg transition-colors duration-200 font-medium group">
              <span className="flex items-center space-x-2">
                <span>Start Your Journey</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
            
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-lg transition-colors duration-200 font-medium hover:bg-white/20">
              Learn More
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Best Price Guarantee',
                description: 'We match any competitor\'s price or give you the difference back'
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: '24/7 Support',
                description: 'Round-the-clock assistance for all your travel needs'
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: 'Personalized Experience',
                description: 'Tailored travel plans designed just for you'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full mb-3 text-blue-400">
                  {feature.icon}
                </div>
                <h3 className="text-white font-medium text-base mb-1">{feature.title}</h3>
                <p className="text-white/70 text-xs">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Special Offer */}
          <div className="mt-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 max-w-md mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-400 font-medium text-sm">Limited Time Offer</span>
            </div>
            <p className="text-white text-base font-medium">
              Get <span className="text-blue-400 font-semibold">20% OFF</span> your first booking when you sign up today!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction 