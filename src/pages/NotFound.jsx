import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        {/* Coffee Cup with Steam */}
        <div className="coffee-illustration">
          <div className="coffee-cup">
            <div className="steam">
              <span className="steam-line steam-1"></span>
              <span className="steam-line steam-2"></span>
              <span className="steam-line steam-3"></span>
            </div>
            <div className="cup-body">
              <div className="cup-handle"></div>
              <div className="coffee-liquid"></div>
              <div className="cup-number">404</div>
            </div>
            <div className="cup-saucer"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="not-found-main">
          <h1 className="not-found-heading">Oops! Coffee Break Gone Wrong</h1>
          <p className="not-found-text">
            Looks like this page took an extended coffee break and never came back! 
            <br />
            <span className="not-found-subtext">
              The URL you're looking for doesn't exist: <code>{location.pathname}</code>
            </span>
          </p>
          
          {/* Action Buttons */}
          <div className="not-found-buttons">
            <button className="not-found-btn primary" onClick={() => navigate('/')}>
              <span className="btn-icon">🏠</span>
              <span>Back to Home</span>
            </button>
            <button className="not-found-btn secondary" onClick={() => navigate('/menu')}>
              <span className="btn-icon">☕</span>
              <span>Browse Menu</span>
            </button>
          </div>

          {/* Additional Info */}
          <div className="not-found-info">
            <p>💡 <strong>Quick Links:</strong></p>
            <div className="quick-links">
              <button onClick={() => navigate('/about')} className="quick-link">About Us</button>
              <button onClick={() => navigate('/contact')} className="quick-link">Contact</button>
              <button onClick={() => navigate('/orders')} className="quick-link">Orders</button>
            </div>
          </div>
        </div>

        {/* Background Coffee Beans */}
        <div className="coffee-beans">
          <span className="bean bean-1">☕</span>
          <span className="bean bean-2">☕</span>
          <span className="bean bean-3">☕</span>
          <span className="bean bean-4">☕</span>
          <span className="bean bean-5">☕</span>
        </div>
      </div>
    </div>
  )
}

export default NotFound

