import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from '../../components/ScrollToTop'
import Home from '../home/Home'
import Flight from '../flight/Flight'
import Hotel from '../hotel/Hotel'
import Train from '../train/Train'
import Bus from '../bus/Bus'
import Cruise from '../cruise/Cruise'
import Cab from '../cab/Cab' 
import Homestay from '../homestay/Homestay'
import Visa from '../visa/Visa'
import Explore from '../explore/Explore'
import Travel from '../travel/Travel'
import Blog from '../blog/Blog'
import Terms from '../terms/Terms'
import Policy from '../policy/Policy'
import TermsandPrivacyPolicy from '../legal/TermsandPrivacyPolicy'
import Offers from '../offers/Offers'
import Login from '../auth/Login'
import Signup from '../auth/Signup'

function AppRouter() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flight" element={<Flight />} />
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/train" element={<Train />} />
        <Route path="/bus" element={<Bus />} />
        <Route path="/cruise" element={<Cruise />} />
        <Route path="/cab" element={<Cab />} />
        <Route path="/homestay" element={<Homestay />} />
        <Route path="/visa" element={<Visa />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/travel" element={<Travel />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/termsandprivacy" element={<TermsandPrivacyPolicy />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  )
}

export default AppRouter
