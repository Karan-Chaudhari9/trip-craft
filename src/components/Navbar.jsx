import { useState } from 'react'
import Logo from './Logo'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a href="/" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/explore" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Explore
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/travel" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Travel
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/blog" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/terms" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Terms
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/policy" className="text-slate-700 hover:text-slate-900 transition-colors font-medium relative group">
              Privacy Policy
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* User Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="/login" className="text-slate-700 hover:text-slate-900 transition-colors font-medium">
              Login
            </a>
            <a href="/signup" className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Sign Up
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-700 hover:text-slate-900 focus:outline-none transition-colors duration-300 p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-4 pt-2 pb-4 space-y-1 bg-white border-t border-slate-200 shadow-lg">
              <a href="/" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Home</a>
              <a href="/explore" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Explore</a>
              <a href="/travel" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Travel</a>
              <a href="/blog" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Blog</a>
              <a href="/terms" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Terms</a>
              <a href="/privacy-policy" className="block px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Privacy Policy</a>
              <div className="border-t border-slate-200 mt-4 pt-4 space-y-2">
                <a href="/login" className="block w-full text-left px-3 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md font-medium transition-colors duration-300">Login</a>
                <a href="/signup" className="block w-full text-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
