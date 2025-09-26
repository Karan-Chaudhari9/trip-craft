import React from 'react'

function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700 mb-4">
            By accessing and using TripCraft's services, you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our services.
          </p>
          <p className="text-gray-700">
            These terms apply to all users of our platform, including travelers, service providers, and any other parties who access our services.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Description</h2>
          <p className="text-gray-700 mb-4">
            TripCraft provides an online travel booking platform that allows users to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Book flights, hotels, trains, buses, and other travel services</li>
            <li>Search and compare travel options</li>
            <li>Access travel information and recommendations</li>
            <li>Manage travel itineraries and bookings</li>
            <li>Access customer support and travel assistance</li>
          </ul>
          <p className="text-gray-700">
            We act as an intermediary between travelers and travel service providers, facilitating bookings and providing customer support.
          </p>
        </div>

        {/* User Accounts */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Accounts</h2>
          <p className="text-gray-700 mb-4">
            To access certain features of our platform, you may need to create an account. You are responsible for:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Providing accurate and complete information during registration</li>
            <li>Maintaining the security of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
          </ul>
          <p className="text-gray-700">
            We reserve the right to terminate accounts that violate these terms or engage in fraudulent activities.
          </p>
        </div>

        {/* Booking and Payment */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Booking and Payment</h2>
          <p className="text-gray-700 mb-4">
            When making bookings through our platform:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>All prices are displayed in Indian Rupees (₹) unless otherwise stated</li>
            <li>Payment is processed securely through our payment partners</li>
            <li>Booking confirmations will be sent via email</li>
            <li>Cancellation and refund policies vary by service provider</li>
            <li>Additional fees may apply for changes or cancellations</li>
          </ul>
          <p className="text-gray-700">
            We are not responsible for the quality of services provided by third-party travel service providers.
          </p>
        </div>

        {/* Prohibited Activities */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Prohibited Activities</h2>
          <p className="text-gray-700 mb-4">
            You agree not to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Use our services for any illegal or unauthorized purpose</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with or disrupt our services</li>
            <li>Use automated systems to access our platform</li>
            <li>Submit false or misleading information</li>
            <li>Violate any applicable laws or regulations</li>
          </ul>
        </div>

        {/* Privacy and Data */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Privacy and Data Protection</h2>
          <p className="text-gray-700 mb-4">
            Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, 
            which is incorporated into these Terms of Service by reference.
          </p>
          <p className="text-gray-700">
            By using our services, you consent to the collection and use of your information as described in our Privacy Policy.
          </p>
        </div>

        {/* Intellectual Property */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
          <p className="text-gray-700 mb-4">
            All content on our platform, including text, graphics, logos, and software, is owned by TripCraft or our licensors 
            and is protected by copyright and other intellectual property laws.
          </p>
          <p className="text-gray-700">
            You may not reproduce, distribute, or create derivative works without our express written permission.
          </p>
        </div>

        {/* Limitation of Liability */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Limitation of Liability</h2>
          <p className="text-gray-700 mb-4">
            TripCraft shall not be liable for any indirect, incidental, special, or consequential damages arising from your use 
            of our services, including but not limited to lost profits, data, or business opportunities.
          </p>
          <p className="text-gray-700">
            Our total liability shall not exceed the amount you paid for the specific service giving rise to the claim.
          </p>
        </div>

        {/* Changes to Terms */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Terms</h2>
          <p className="text-gray-700 mb-4">
            We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting 
            on our platform. Your continued use of our services after changes are posted constitutes acceptance of the new terms.
          </p>
          <p className="text-gray-700">
            We will notify users of significant changes via email or through our platform.
          </p>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-blue-100 mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="space-y-2">
            <p className="text-blue-100">Email: legal@tripcraft.com</p>
            <p className="text-blue-100">Phone: +91-1800-TRIPCRAFT</p>
            <p className="text-blue-100">Address: TripCraft Travel Solutions, Mumbai, India</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terms 