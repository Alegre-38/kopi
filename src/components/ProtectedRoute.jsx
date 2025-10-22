import React, { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  // Simple authentication check - in real app, this would check a token or auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // Check if user is logged in (for demo, check localStorage)
    const authStatus = localStorage.getItem('isAuthenticated')
    setIsAuthenticated(authStatus === 'true')
    setIsChecking(false)
  }, [])

  if (isChecking) {
    return (
      <div className="loading-container">
        <p>Checking authentication...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    // Show login prompt
    return (
      <div className="auth-prompt">
        <div className="auth-card">
          <h2>Authentication Required</h2>
          <p>Please log in to view your orders.</p>
          <button 
            className="cta"
            onClick={() => {
              localStorage.setItem('isAuthenticated', 'true')
              window.location.reload()
            }}
          >
            Login (Demo)
          </button>
          <p className="auth-note">
            This is a demo. Click "Login" to access the protected route.
          </p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute

