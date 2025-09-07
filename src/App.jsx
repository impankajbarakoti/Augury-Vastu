import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import HomeMain from './Components/HomeMain'
import Footer from './Components/Footer'
import AboutUs from './Pages/AboutUs'
import ContactUs from './Pages/ContactUs'
import Blogs from './Pages/Blogs'
import BlogDetails from './Pages/BlogDetails'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App
