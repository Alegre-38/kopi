import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Menu() {
  const navigate = useNavigate()
  const [orderMessage, setOrderMessage] = useState('')

  const menuItems = [
    {
      id: 'espresso',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQxNv0tY9teWKFLQccd9jAm8CL2bQKkYm_qQ&s',
      name: 'Espresso',
      description: 'Rich, bold, and perfectly balanced.',
      price: '₱85.00'
    },
    {
      id: 'cappuccino',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNQEopxsRTiAJ6VNFB_-rP9Rg6oGFqeXKdgQ&s',
      name: 'Cappuccino',
      description: 'Creamy foam with a sprinkle of chocolate.',
      price: '₱75.00'
    },
    {
      id: 'iced-latte',
      image: 'https://tastylicious.com/wp-content/uploads/2023/01/a-glass-of-iced-latte-on-a-wooden-table-1365x2048.jpg',
      name: 'Iced Latte',
      description: 'Chilled espresso with creamy milk and ice.',
      price: '₱80.00'
    },
    {
      id: 'mocha',
      image: 'https://tse4.mm.bing.net/th/id/OIP.cA8RbfH_U-zAPKaqdUBO6AHaLH?pid=Api&P=0&h=180',
      name: 'Mocha',
      description: 'Espresso, chocolate, and steamed milk.',
      price: '₱85.00'
    },
    {
      id: 'caramel-macchiato',
      image: 'https://tse4.mm.bing.net/th/id/OIP.HWOs83z9ZOxQZnHpztJaxgHaKb?pid=Api&P=0&h=180',
      name: 'Caramel Macchiato',
      description: 'Espresso, vanilla, milk, and caramel drizzle.',
      price: '₱90.00'
    },
    {
      id: 'affogato',
      image: 'https://tse1.mm.bing.net/th/id/OIP.78mdTTcMdp61Ch0enXklyAHaHa?pid=Api&P=0&h=180s',
      name: 'Affogato',
      description: 'Espresso poured over vanilla ice cream.',
      price: '₱95.00'
    },
    {
      id: 'flat-white',
      image: 'https://tse1.mm.bing.net/th/id/OIP.Is6LWAyzibKdvtMscoEEWQHaFj?pid=Api&P=0&h=180',
      name: 'Flat White',
      description: 'Smooth blend of espresso and steamed milk.',
      price: '₱80.00'
    },
    {
      id: 'americano',
      image: 'https://tse2.mm.bing.net/th/id/OIP.MiiZqOen8-EgFmRfto5JZQHaGN?pid=Api&P=0&h=180',
      name: 'Americano',
      description: 'Espresso with added hot water.',
      price: '₱65.00'
    },
    {
      id: 'matcha-latte',
      image: 'https://tse1.mm.bing.net/th/id/OIP.84lVnkIzYPAtYrVW5SuA3gHaIH?pid=Api&P=0&h=180',
      name: 'Matcha Latte',
      description: 'Japanese matcha green tea with steamed milk.',
      price: '₱90.00'
    },
    {
      id: 'hot-chocolate',
      image: 'https://tse3.mm.bing.net/th/id/OIP.CYBlNR4p1UjdVowRKSFdwwHaHa?pid=Api&P=0&h=180',
      name: 'Hot Chocolate',
      description: 'Rich chocolate with steamed milk and cream.',
      price: '₱80.00'
    }
  ]

  const handleOrder = (item) => {
    setOrderMessage(`Successfully ordered: ${item.name}!`)
    setTimeout(() => setOrderMessage(''), 3000)
    
    // Add to orders in localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.push({
      id: Date.now(),
      item: item.name,
      price: item.price,
      date: new Date().toLocaleString()
    })
    localStorage.setItem('orders', JSON.stringify(orders))
  }

  const handleViewDetails = (itemId) => {
    navigate(`/menu/${itemId}`)
  }

  return (
    <section className="menu-page">
      <h2>Full Menu</h2>
      
      {orderMessage && (
        <div className="order-message">
          {orderMessage}
        </div>
      )}
      
      <div className="modal-menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="menu-price">{item.price}</div>
            <button 
              className="order-btn" 
              onClick={() => handleOrder(item)}
            >
              ORDER
            </button>
            <button 
              className="details-btn" 
              onClick={() => handleViewDetails(item.id)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Menu

