import React, { useState } from 'react';
import { Shield, FileText, Eye, Lock, Users, Globe, Phone, Mail, MapPin, Clock, AlertTriangle, CheckCircle, Info } from 'lucide-react';

function TermsandPrivacyPolicy() {
  const [activeTab, setActiveTab] = useState('terms');
  const [activeSection, setActiveSection] = useState('');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const termsNavItems = [
    { id: 'acceptance', label: 'Acceptance of Terms', icon: CheckCircle },
    { id: 'services', label: 'Our Services', icon: Globe },
    { id: 'accounts', label: 'User Accounts', icon: Users },
    { id: 'booking', label: 'Booking & Payment', icon: FileText },
    { id: 'prohibited', label: 'Prohibited Activities', icon: AlertTriangle },
    { id: 'liability', label: 'Liability', icon: Shield },
    { id: 'changes', label: 'Changes to Terms', icon: Info }
  ];

  const privacyNavItems = [
    { id: 'introduction', label: 'Introduction', icon: Info },
    { id: 'collection', label: 'Data Collection', icon: Eye },
    { id: 'usage', label: 'How We Use Data', icon: FileText },
    { id: 'sharing', label: 'Data Sharing', icon: Users },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'rights', label: 'Your Rights', icon: Shield },
    { id: 'cookies', label: 'Cookies', icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Legal Information</h1>
            </div>
            <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex space-x-1 mt-4">
            <button
              onClick={() => setActiveTab('terms')}
              className={`px-6 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === 'terms'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Terms of Service
            </button>
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-6 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === 'privacy'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 sticky top-32">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Quick Navigation</h3>
              </div>
              <nav className="p-2">
                {(activeTab === 'terms' ? termsNavItems : privacyNavItems).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-md transition-colors text-left ${
                      activeSection === item.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="h-4 w-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'terms' && (
              <div className="space-y-6">
                {/* Acceptance of Terms */}
                <div id="acceptance" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
                  </div>
                  <p className="text-gray-700 mb-3">
                    By accessing and using TripCraft's services, you agree to be bound by these Terms of Service. 
                    If you do not agree to these terms, please do not use our services.
                  </p>
                  <p className="text-gray-700">
                    These terms apply to all users of our platform, including travelers, service providers, and any other parties who access our services.
                  </p>
                </div>

                {/* Services */}
                <div id="services" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Globe className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">2. Our Services</h2>
                  </div>
                  <p className="text-gray-700 mb-3">
                    TripCraft provides an online travel booking platform that allows users to:
                  </p>
                  <div className="grid md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700 text-sm">Book flights, hotels, trains, buses</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700 text-sm">Search and compare options</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700 text-sm">Access travel recommendations</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700 text-sm">Manage itineraries</span>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    We act as an intermediary between travelers and travel service providers, facilitating bookings and providing customer support.
                  </p>
                </div>

                {/* User Accounts */}
                <div id="accounts" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Users className="h-6 w-6 text-purple-600" />
                    <h2 className="text-xl font-bold text-gray-900">3. User Accounts</h2>
                  </div>
                  <p className="text-gray-700 mb-3">
                    To access certain features of our platform, you may need to create an account. You are responsible for:
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">Providing accurate and complete information during registration</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">Maintaining the security of your account credentials</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">All activities that occur under your account</span>
                    </div>
                  </div>
                </div>

                {/* Booking and Payment */}
                <div id="booking" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <FileText className="h-6 w-6 text-orange-600" />
                    <h2 className="text-xl font-bold text-gray-900">4. Booking & Payment</h2>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-md p-4 mb-4">
                    <div className="flex items-start space-x-2">
                      <Info className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-orange-800 text-sm">
                          All prices are displayed in Indian Rupees (₹) unless otherwise stated. Additional fees may apply for changes or cancellations.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Payment Process</h4>
                      <p className="text-gray-700 text-sm">Payment is processed securely through our certified payment partners with industry-standard encryption.</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Confirmations</h4>
                      <p className="text-gray-700 text-sm">Booking confirmations will be sent via email and SMS within 15 minutes of successful payment.</p>
                    </div>
                  </div>
                </div>

                {/* Prohibited Activities */}
                <div id="prohibited" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                    <h2 className="text-xl font-bold text-gray-900">5. Prohibited Activities</h2>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <p className="text-red-800 text-sm mb-3 font-medium">You agree not to:</p>
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2">
                        <div className="h-1.5 w-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-red-800 text-sm">Use our services for any illegal or unauthorized purpose</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="h-1.5 w-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-red-800 text-sm">Attempt to gain unauthorized access to our systems</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="h-1.5 w-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-red-800 text-sm">Submit false or misleading information</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Liability */}
                <div id="liability" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="h-6 w-6 text-gray-600" />
                    <h2 className="text-xl font-bold text-gray-900">6. Limitation of Liability</h2>
                  </div>
                  <p className="text-gray-700 mb-3">
                    TripCraft shall not be liable for any indirect, incidental, special, or consequential damages arising from your use 
                    of our services, including but not limited to lost profits, data, or business opportunities.
                  </p>
                  <p className="text-gray-700">
                    Our total liability shall not exceed the amount you paid for the specific service giving rise to the claim.
                  </p>
                </div>

                {/* Changes */}
                <div id="changes" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Info className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">7. Changes to Terms</h2>
                  </div>
                  <p className="text-gray-700">
                    We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting 
                    on our platform. Your continued use of our services after changes are posted constitutes acceptance of the new terms.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                {/* Introduction */}
                <div id="introduction" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Info className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">1. Introduction</h2>
                  </div>
                  <p className="text-gray-700 mb-3">
                    TripCraft is committed to protecting your privacy. This Privacy Policy explains how we collect, 
                    use, disclose, and safeguard your information when you use our travel booking platform and services.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                    <p className="text-blue-800 text-sm">
                      By using our services, you consent to the data practices described in this policy.
                    </p>
                  </div>
                </div>

                {/* Data Collection */}
                <div id="collection" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Eye className="h-6 w-6 text-green-600" />
                    <h2 className="text-xl font-bold text-gray-900">2. Information We Collect</h2>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Personal Information</h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-green-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Name, email, phone number</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-green-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Passport & travel documents</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-green-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Payment information</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-green-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Travel preferences</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Automatically Collected</h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-orange-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Device information</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-orange-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Usage data</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-orange-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Location data (with consent)</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-orange-600 rounded-full"></div>
                          <span className="text-gray-700 text-sm">Cookies & tracking</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Usage */}
                <div id="usage" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <FileText className="h-6 w-6 text-purple-600" />
                    <h2 className="text-xl font-bold text-gray-900">3. How We Use Your Information</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Processing travel bookings</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Providing customer support</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Sending confirmations & updates</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Personalizing recommendations</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Preventing fraud</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Legal compliance</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Sharing */}
                <div id="sharing" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Users className="h-6 w-6 text-orange-600" />
                    <h2 className="text-xl font-bold text-gray-900">4. Information Sharing</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium text-gray-900 mb-1">Service Providers</h4>
                      <p className="text-gray-700 text-sm">We share information with airlines, hotels, and other travel providers to complete your bookings.</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-medium text-gray-900 mb-1">Payment Processors</h4>
                      <p className="text-gray-700 text-sm">Payment information is shared with secure, certified payment partners.</p>
                    </div>
                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-medium text-gray-900 mb-1">Legal Requirements</h4>
                      <p className="text-gray-700 text-sm">We may disclose information when required by law or government request.</p>
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div id="security" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Lock className="h-6 w-6 text-red-600" />
                    <h2 className="text-xl font-bold text-gray-900">5. Data Security</h2>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4">
                    <p className="text-green-800 text-sm">
                      We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, or disclosure.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Lock className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700 text-sm">256-bit SSL encryption</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700 text-sm">Regular security audits</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700 text-sm">Access controls</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700 text-sm">Secure data centers</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your Rights */}
                <div id="rights" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="h-6 w-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">6. Your Rights</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Eye className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-gray-900 text-sm font-medium">Access:</span>
                          <p className="text-gray-700 text-sm">Request a copy of your data</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <FileText className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-gray-900 text-sm font-medium">Correction:</span>
                          <p className="text-gray-700 text-sm">Update inaccurate information</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-gray-900 text-sm font-medium">Deletion:</span>
                          <p className="text-gray-700 text-sm">Request data deletion</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Globe className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-gray-900 text-sm font-medium">Portability:</span>
                          <p className="text-gray-700 text-sm">Receive data in portable format</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cookies */}
                <div id="cookies" className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Globe className="h-6 w-6 text-orange-600" />
                    <h2 className="text-xl font-bold text-gray-900">7. Cookies & Tracking</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="bg-gray-50 rounded-md p-3">
                        <h5 className="font-medium text-gray-900 text-sm mb-1">Essential Cookies</h5>
                        <p className="text-gray-700 text-xs">Required for basic functionality</p>
                      </div>
                      <div className="bg-blue-50 rounded-md p-3">
                        <h5 className="font-medium text-gray-900 text-sm mb-1">Analytics Cookies</h5>
                        <p className="text-gray-700 text-xs">Help us understand usage patterns</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-purple-50 rounded-md p-3">
                        <h5 className="font-medium text-gray-900 text-sm mb-1">Marketing Cookies</h5>
                        <p className="text-gray-700 text-xs">Used for personalized advertising</p>
                      </div>
                      <div className="bg-green-50 rounded-md p-3">
                        <h5 className="font-medium text-gray-900 text-sm mb-1">Preference Cookies</h5>
                        <p className="text-gray-700 text-xs">Remember your settings</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Need Help or Have Questions?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-blue-200 text-xs">legal@tripcraft.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm font-medium">Phone</p>
                <p className="text-blue-200 text-xs">+91-1800-TRIPCRAFT</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm font-medium">Address</p>
                <p className="text-blue-200 text-xs">Mumbai, India</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm font-medium">Support Hours</p>
                <p className="text-blue-200 text-xs">24/7 Available</p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-blue-500">
            <p className="text-blue-100 text-sm">
              For privacy-related inquiries, contact our Data Protection Officer at: 
              <span className="font-medium text-white"> dpo@tripcraft.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TermsandPrivacyPolicy