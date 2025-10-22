import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import MenuDetail from './pages/MenuDetail'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import Features from './pages/Features'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <div className="App">
      <Header />
      <ScrollToTop />
      <main>
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          
          {/* Dynamic Route - Menu Item Detail */}
          <Route path="/menu/:itemId" element={<MenuDetail />} />
          
          <Route path="/contact" element={<Contact />} />
          
          {/* Features Demo Page */}
          <Route path="/features" element={<Features />} />
          
          {/* Protected Route - Orders Page */}
          <Route 
            path="/orders" 
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Not Found Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

