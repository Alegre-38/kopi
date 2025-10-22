import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MenuModal from '../components/MenuModal'

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const navigate = useNavigate()

  const openModal = (e) => {
    e.preventDefault()
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const goToMenu = () => {
    navigate('/menu')
  }

  const featuredItems = [
    {
      id: 'espresso',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQxNv0tY9teWKFLQccd9jAm8CL2bQKkYm_qQ&s',
      name: 'Espresso',
      description: 'Rich, bold, and perfectly balanced.'
    },
    {
      id: 'cappuccino',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNQEopxsRTiAJ6VNFB_-rP9Rg6oGFqeXKdgQ&s',
      name: 'Cappuccino',
      description: 'Creamy foam with a sprinkle of chocolate.'
    },
    {
      id: 'pastries',
      image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTExMWFhUXGBsbGBgYGB4fGhsaGh0bHh0aHhoaHSghGh0lHRsaITEhJSkrLi4uGB8zODMsNygtLisBCgoKDg0OGxAQGyslICUtLS8tLS81LS0tLS8tLS0tLS8tLy0tLS0tLS0tLS0tLS0tLS0rLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAbAAACAgMBAAAAAAAAAAAAAAAFBgMEAAIHAf/EAEUQAAIBAgQDBQUFBQUHBQEAAAECEQMhAAQSMQVBUQYTImFxMoGRobFCUsHR8BQjYnLhB4KSovEVFkNTssLSJDM0Y3Ml/8QAGQEAAwEBAQAAAAAAAAAAAAAAAgMEAQAF/8QALxEAAQQCAgEDAwMCBwAAAAAAAQACAxESITFBBCJRYRNxgTKx8CNCFDORocHR4f/aAAwDAQACEQMRAD8ACvWXbSxHmJMGfPFd9BsFIA5/PlizUYHZCfWRfrlBwdXnwwOkcP8AieedI0suUUFRBJ1EcwB/WMGc1ngO8Ip6pAmPZHm0X9MMVPsvl0qd8oJqRGo3K9BB8J/DEdXsolbNVczm3DFmB0gwo0kgAC3W/nPPBvxAFhTY3u01Yy4mTfqmDs1QqoKZenp0qpkrIuCQL+trYG9uKeqrSYCSqXH94/IYBsrn6GXqsXUDcEEC8WBUg/DFXi/bH9o0EsqFI+0v+HrAGPJ8OJ0svudOgFXZg57JS4TQ/aauZq+0oCA9WD3t6xPhGFPioq0KhpjdNWw+sSOpOx/LDH2Tza13qMwXwosBNWNJEK0mRuTPxwwt2kptp0jSBoWmF5xMwvwYnqRjvJ14tBj4lQsq7SNmKJcTJIv56Rirlch+0OtLKgE+IljAEC/U8sGOI8Wy+Yp6SsVQCSI2PWf5o3OA/AsqtN3qVSQEUC8EknlG17E/DCGRiIV8pz0m/hfY3hGYD1qiBUEhRJBN9oIki0+8Y54PZB13Hh1eLpBM/Pb3Y6R2k4lQqthSy96jBqtTWJIkECm4bYESw8lxzyvxn9m0UmpoR+1Og+QxVCcyqm3oRpXL6YPPLy5X9OkfPFd+H0/9Mu20QPqfzwnV+06uTFNm81qR6C59k4ndaxH/ABTL06Y/ibW5HVAdVvQnCRj7pukR+PYUH9rqE2p1PVlX6ajivV7JUtMtTVztBZpJHUi31xH/ALa4WN6rT5Vb/wCXGn+9+S/51vR1PwBkcjiiLxD1V5m8nptqf+0Sz4e6WfV1P+b8sJGfw19n6lEPVqVKlMBg1Wmi1LmwVlYyIB3A59MJWdzmXFX/AO3yUAjd4g6+uN25/qm7Mzjl7S2Rxvyqp3CmPCLg+0w5HkAJBx0kPIyPgKTGczj18/otwTtWuphTpz9nU5P1H4YzdpnP/T0/V2/9uGq8lQ5VHrtyB04N9i+ImrTqIwoq1OxYzIINhEDr+OFviWcy5YmilYECbM0X5RYc8L3BuE5laaVK9OmqVIKgVQxjowC3IjlgyI2O0kMc6LJ2uaZ/Mjf/AMJ16YzFn9vyP+tr/wCNDjMduj0UWr//2Q==',
      name: 'Fresh Pastries',
      description: 'Baked daily for the perfect pairing.'
    }
  ]

  const reviews = [
    {
      text: 'The best coffee in town! Cozy atmosphere and friendly staff.',
      author: 'Maria G.'
    },
    {
      text: 'Love the pastries and the latte art. Highly recommended!',
      author: 'James P.'
    },
    {
      text: 'A perfect spot to relax or work. Free Wi-Fi is a plus!',
      author: 'Chloe R.'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Tambay kopi</h1>
        <p>Tambay pero may pangarap.</p>
        <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button className="cta" onClick={goToMenu}>
            View Menu
          </button>
          <button className="cta-secondary" onClick={() => navigate('/features')}>
            🎯 View All Features
          </button>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="menu-preview">
        <h2>Our Favorites</h2>
        <div className="menu-items">
          {featuredItems.map((item) => (
            <div key={item.id} className="item">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <div className="reviews">
        <div className="reviews-title">What Our Customers Say</div>
        <div className="review-list">
          {reviews.map((review, index) => (
            <div key={index} className="review">
              <div className="review-text">{review.text}</div>
              <div className="review-author">– {review.author}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Modal */}
      {isModalOpen && <MenuModal onClose={closeModal} />}
    </>
  )
}

export default Home

