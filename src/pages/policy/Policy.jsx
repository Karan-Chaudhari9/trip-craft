import React from 'react'

function Policy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
          <p className="text-gray-700 mb-4">
            TripCraft ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you use our travel booking platform and services.
          </p>
          <p className="text-gray-700">
            By using our services, you consent to the data practices described in this policy. If you do not agree with our policies 
            and practices, please do not use our services.
          </p>
        </div>

        {/* Information We Collect */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
          <p className="text-gray-700 mb-4">
            We collect personal information that you provide directly to us, including:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>Name, email address, and phone number</li>
            <li>Passport and travel document information</li>
            <li>Payment and billing information</li>
            <li>Travel preferences and booking history</li>
            <li>Communication preferences</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
          <p className="text-gray-700 mb-4">
            When you use our platform, we automatically collect certain information:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>Device information (IP address, browser type, operating system)</li>
            <li>Usage data (pages visited, time spent, search queries)</li>
            <li>Location data (with your consent)</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Third-Party Information</h3>
          <p className="text-gray-700">
            We may receive information from travel service providers, payment processors, and other third parties to facilitate 
            your bookings and provide customer support.
          </p>
        </div>

        {/* How We Use Information */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">
            We use the information we collect for various purposes, including:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Processing and managing your travel bookings</li>
            <li>Providing customer support and assistance</li>
            <li>Sending booking confirmations and travel updates</li>
            <li>Personalizing your experience and recommendations</li>
            <li>Improving our services and platform functionality</li>
            <li>Preventing fraud and ensuring security</li>
            <li>Complying with legal obligations</li>
            <li>Marketing and promotional communications (with your consent)</li>
          </ul>
        </div>

        {/* Information Sharing */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Information Sharing and Disclosure</h2>
          <p className="text-gray-700 mb-4">
            We may share your information in the following circumstances:
          </p>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Service Providers</h3>
          <p className="text-gray-700 mb-4">
            We share information with travel service providers (airlines, hotels, etc.) to complete your bookings and provide 
            the requested services.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Payment Processors</h3>
          <p className="text-gray-700 mb-4">
            Payment information is shared with secure payment processors to process your transactions.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Legal Requirements</h3>
          <p className="text-gray-700 mb-4">
            We may disclose information when required by law, court order, or government request.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">Business Transfers</h3>
          <p className="text-gray-700">
            In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity.
          </p>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
          <p className="text-gray-700 mb-4">
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized 
            access, alteration, disclosure, or destruction.
          </p>
          <p className="text-gray-700 mb-4">
            Our security measures include:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Encryption of sensitive data in transit and at rest</li>
            <li>Regular security assessments and updates</li>
            <li>Access controls and authentication measures</li>
            <li>Secure data centers and infrastructure</li>
            <li>Employee training on data protection</li>
          </ul>
          <p className="text-gray-700">
            However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </div>

        {/* Data Retention */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Retention</h2>
          <p className="text-gray-700 mb-4">
            We retain your personal information for as long as necessary to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Provide our services and maintain your account</li>
            <li>Comply with legal obligations</li>
            <li>Resolve disputes and enforce agreements</li>
            <li>Improve our services</li>
          </ul>
          <p className="text-gray-700">
            When we no longer need your information, we will securely delete or anonymize it in accordance with applicable laws.
          </p>
        </div>

        {/* Your Rights */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights and Choices</h2>
          <p className="text-gray-700 mb-4">
            You have certain rights regarding your personal information:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li><strong>Access:</strong> Request a copy of your personal information</li>
            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information</li>
            <li><strong>Portability:</strong> Receive your data in a portable format</li>
            <li><strong>Objection:</strong> Object to certain processing activities</li>
            <li><strong>Withdrawal:</strong> Withdraw consent for marketing communications</li>
          </ul>
          <p className="text-gray-700">
            To exercise these rights, please contact us using the information provided below.
          </p>
        </div>

        {/* Cookies and Tracking */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies and Tracking Technologies</h2>
          <p className="text-gray-700 mb-4">
            We use cookies and similar technologies to enhance your experience on our platform:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li><strong>Essential cookies:</strong> Required for basic platform functionality</li>
            <li><strong>Analytics cookies:</strong> Help us understand how you use our platform</li>
            <li><strong>Marketing cookies:</strong> Used for personalized advertising</li>
            <li><strong>Preference cookies:</strong> Remember your settings and preferences</li>
          </ul>
          <p className="text-gray-700">
            You can control cookie settings through your browser preferences, though disabling certain cookies may affect 
            platform functionality.
          </p>
        </div>

        {/* International Transfers */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">9. International Data Transfers</h2>
          <p className="text-gray-700 mb-4">
            Your information may be transferred to and processed in countries other than your own. We ensure that such transfers 
            comply with applicable data protection laws and implement appropriate safeguards.
          </p>
          <p className="text-gray-700">
            For transfers to countries without adequate data protection laws, we use standard contractual clauses and other 
            appropriate safeguards to protect your information.
          </p>
        </div>

        {/* Children's Privacy */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Children's Privacy</h2>
          <p className="text-gray-700 mb-4">
            Our services are not intended for children under 13 years of age. We do not knowingly collect personal information 
            from children under 13.
          </p>
          <p className="text-gray-700">
            If you believe we have collected information from a child under 13, please contact us immediately, and we will 
            take steps to delete such information.
          </p>
        </div>

        {/* Changes to Policy */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to This Privacy Policy</h2>
          <p className="text-gray-700 mb-4">
            We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. 
            We will notify you of any material changes by:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Posting the updated policy on our platform</li>
            <li>Sending email notifications to registered users</li>
            <li>Displaying prominent notices on our website</li>
          </ul>
          <p className="text-gray-700">
            Your continued use of our services after changes become effective constitutes acceptance of the updated policy.
          </p>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-blue-100 mb-4">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="space-y-2">
            <p className="text-blue-100">Email: privacy@tripcraft.com</p>
            <p className="text-blue-100">Phone: +91-1800-TRIPCRAFT</p>
            <p className="text-blue-100">Address: TripCraft Travel Solutions, Mumbai, India</p>
            <p className="text-blue-100">Data Protection Officer: dpo@tripcraft.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Policy 