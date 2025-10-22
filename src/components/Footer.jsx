import React from 'react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Social Media Section */}
      <div className="social-media">
        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <span>🌐</span>
        </a>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <span>📸</span>
        </a>
        <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <span>🐦</span>
        </a>
      </div>

      <footer>
        <p>&copy; {currentYear} Tambay Kopi. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Footer

