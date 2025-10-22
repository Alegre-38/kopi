import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header>
      <Link to="/" className="logo" onClick={closeMenu}>
        Tambay kopi
      </Link>
      <button 
        className="nav-toggle" 
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        &#9776;
      </button>
      <nav className={isMenuOpen ? 'active' : ''}>
        <NavLink 
          to="/" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          Home
        </NavLink>
        <NavLink 
          to="/menu" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          Menu
        </NavLink>
        <NavLink 
          to="/about" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          About
        </NavLink>
        <NavLink 
          to="/contact" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          Contact
        </NavLink>
        <NavLink 
          to="/features" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          Features
        </NavLink>
        <NavLink 
          to="/orders" 
          onClick={closeMenu}
          className={({ isActive }) => isActive ? 'active-link' : ''}
        >
          Orders
        </NavLink>
      </nav>
    </header>
  )
}

export default Header

