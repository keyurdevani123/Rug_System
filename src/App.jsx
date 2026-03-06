import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Products from './pages/Products/Products'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import CollectionsPage from './pages/Collections/CollectionsPage'
import NotFound from './pages/NotFound/NotFound'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import Dashboard from './pages/Dashboard/Dashboard'
import ScrollToTop from './components/ScrollToTop'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/products"           element={<Products />} />
          <Route path="/products/:category" element={<Products />} />
          <Route path="/collections"        element={<CollectionsPage />} />
          <Route path="/about"              element={<About />} />
          <Route path="/contact"            element={<Contact />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/signup"             element={<Signup />} />
          <Route path="/dashboard"          element={<Dashboard />} />
          <Route path="*"                   element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  )
}

