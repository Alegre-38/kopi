import React from 'react'
import { useNavigate } from 'react-router-dom'

function Features() {
  const navigate = useNavigate()

  return (
    <div className="features-page">
      <section className="features-hero">
        <h1>🎯 Complete SPA Feature Showcase</h1>
        <p className="features-subtitle">
          Tambay Kopi Coffee Shop - Built with React Router DOM
        </p>
      </section>

      <div className="features-container">
        {/* Feature 1: Basic Routing */}
        <div className="feature-card">
          <div className="feature-icon">🏠</div>
          <h2>1. Basic Routing (5 Pages)</h2>
          <p>Navigate between pages without browser reload</p>
          <div className="feature-demo">
            <button className="demo-btn" onClick={() => navigate('/')}>
              Home Page
            </button>
            <button className="demo-btn" onClick={() => navigate('/about')}>
              About Page
            </button>
            <button className="demo-btn" onClick={() => navigate('/menu')}>
              Menu Page
            </button>
            <button className="demo-btn" onClick={() => navigate('/contact')}>
              Contact Page
            </button>
            <button className="demo-btn" onClick={() => navigate('/orders')}>
              Orders Page
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ React Router DOM</code>
            <code>✓ No Page Reload</code>
          </div>
        </div>

        {/* Feature 2: Dynamic Routing */}
        <div className="feature-card">
          <div className="feature-icon">🔗</div>
          <h2>2. Dynamic Routing</h2>
          <p>Routes with parameters for individual menu items</p>
          <div className="feature-demo">
            <button className="demo-btn" onClick={() => navigate('/menu/espresso')}>
              Espresso Details
            </button>
            <button className="demo-btn" onClick={() => navigate('/menu/cappuccino')}>
              Cappuccino Details
            </button>
            <button className="demo-btn" onClick={() => navigate('/menu/mocha')}>
              Mocha Details
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ useParams()</code>
            <code>✓ Path: /menu/:itemId</code>
          </div>
        </div>

        {/* Feature 3: Programmatic Navigation */}
        <div className="feature-card">
          <div className="feature-icon">🎮</div>
          <h2>3. Programmatic Navigation</h2>
          <p>Navigate using JavaScript/buttons (not just links)</p>
          <div className="feature-demo">
            <button 
              className="demo-btn primary" 
              onClick={() => {
                alert('Navigating programmatically!')
                navigate('/menu')
              }}
            >
              Go to Menu (Programmatic)
            </button>
            <button 
              className="demo-btn secondary" 
              onClick={() => {
                navigate(-1)
              }}
            >
              Go Back (History)
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ useNavigate()</code>
            <code>✓ Button onClick</code>
          </div>
        </div>

        {/* Feature 4: Protected Routes */}
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h2>4. Protected Routes</h2>
          <p>Authentication required for certain pages</p>
          <div className="feature-demo">
            <button className="demo-btn" onClick={() => navigate('/orders')}>
              Try Accessing Orders
            </button>
            <p className="feature-note">
              {localStorage.getItem('isAuthenticated') === 'true' 
                ? '✓ You are logged in' 
                : '⚠️ Login required to view orders'}
            </p>
            <button 
              className="demo-btn small"
              onClick={() => {
                if (localStorage.getItem('isAuthenticated') === 'true') {
                  localStorage.removeItem('isAuthenticated')
                  alert('Logged out!')
                } else {
                  localStorage.setItem('isAuthenticated', 'true')
                  alert('Logged in!')
                }
                window.location.reload()
              }}
            >
              {localStorage.getItem('isAuthenticated') === 'true' ? 'Logout' : 'Login (Demo)'}
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ ProtectedRoute Component</code>
            <code>✓ Auth Check</code>
          </div>
        </div>

        {/* Feature 5: 404 Page */}
        <div className="feature-card">
          <div className="feature-icon">☕</div>
          <h2>5. Custom 404 Page</h2>
          <p>Beautiful error page for invalid routes</p>
          <div className="feature-demo">
            <button 
              className="demo-btn" 
              onClick={() => navigate('/this-page-does-not-exist')}
            >
              Test 404 Page
            </button>
            <button 
              className="demo-btn" 
              onClick={() => navigate('/random-url-123')}
            >
              Another Invalid URL
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ Path: "*"</code>
            <code>✓ Custom Design</code>
            <code>✓ Coffee Theme</code>
          </div>
        </div>

        {/* Feature 6: Header Component */}
        <div className="feature-card">
          <div className="feature-icon">📑</div>
          <h2>6. Header Component</h2>
          <p>Reusable navigation component with active links</p>
          <div className="feature-demo">
            <p className="feature-note">
              ✓ Sticky header visible on all pages<br/>
              ✓ Active link highlighting with useLocation()<br/>
              ✓ Mobile responsive hamburger menu
            </p>
          </div>
          <div className="feature-tech">
            <code>✓ NavLink Component</code>
            <code>✓ Active Styling</code>
          </div>
        </div>

        {/* Feature 7: Nested Routes */}
        <div className="feature-card">
          <div className="feature-icon">🌲</div>
          <h2>7. Nested Routes</h2>
          <p>Menu page with nested item detail pages</p>
          <div className="feature-demo">
            <p className="feature-note">
              Menu → Menu Item Detail (nested structure)<br/>
              Route: /menu → /menu/:itemId
            </p>
            <button className="demo-btn" onClick={() => navigate('/menu')}>
              View Menu Structure
            </button>
          </div>
          <div className="feature-tech">
            <code>✓ Parent: /menu</code>
            <code>✓ Child: /menu/:itemId</code>
          </div>
        </div>

        {/* Feature 8: Styling */}
        <div className="feature-card">
          <div className="feature-icon">🎨</div>
          <h2>8. Custom CSS Styling</h2>
          <p>Coffee shop themed design</p>
          <div className="feature-demo">
            <div className="color-palette">
              <div className="color-box" style={{background: '#6d4c41'}}>Brown</div>
              <div className="color-box" style={{background: '#ffe0b2'}}>Cream</div>
              <div className="color-box" style={{background: '#ffb74d'}}>Orange</div>
            </div>
          </div>
          <div className="feature-tech">
            <code>✓ 1400+ lines CSS</code>
            <code>✓ Responsive Design</code>
            <code>✓ Animations</code>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <section className="features-summary">
        <h2>✅ Lab Requirements Complete</h2>
        <div className="requirements-grid">
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Single Page Application (SPA)</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>React Router DOM Implementation</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>5 Main Sections</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Header Component</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>No Browser Reload Navigation</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Dynamic Routing</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Protected Routes</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Programmatic Navigation</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>404 Error Page</span>
          </div>
          <div className="requirement-item">
            <span className="check">✓</span>
            <span>Custom CSS Styling</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features

