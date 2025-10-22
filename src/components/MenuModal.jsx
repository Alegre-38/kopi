import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function MenuModal({ onClose }) {
  const navigate = useNavigate()

  useEffect(() => {
    // Close modal with Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal show') {
      onClose()
    }
  }

  const goToFullMenu = () => {
    onClose()
    navigate('/menu')
  }

  return (
    <div className="modal show" onClick={handleBackdropClick}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>Full Menu</h2>
        <p style={{ textAlign: 'center', margin: '1rem 0' }}>
          View our complete menu with all items and prices
        </p>
        <button className="cta" onClick={goToFullMenu} style={{ width: '100%' }}>
          Go to Menu Page
        </button>
      </div>
    </div>
  )
}

export default MenuModal

