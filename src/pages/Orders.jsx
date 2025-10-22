import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Orders() {
  const [orders, setOrders] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    navigate('/')
  }

  const handleClearOrders = () => {
    if (window.confirm('Are you sure you want to clear all orders?')) {
      localStorage.removeItem('orders')
      setOrders([])
    }
  }

  const handleDeleteOrder = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId)
    localStorage.setItem('orders', JSON.stringify(updatedOrders))
    setOrders(updatedOrders)
  }

  const totalAmount = orders.reduce((sum, order) => {
    const price = parseFloat(order.price.replace('₱', '').replace(',', ''))
    return sum + price
  }, 0)

  return (
    <section className="orders-page">
      <div className="orders-header">
        <h2>My Orders</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <p className="orders-subtitle">
        Welcome to your protected orders page! This demonstrates a protected route in React Router.
      </p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>You haven't placed any orders yet.</p>
          <button className="cta" onClick={() => navigate('/menu')}>
            Browse Menu
          </button>
        </div>
      ) : (
        <>
          <div className="orders-actions">
            <button className="clear-btn" onClick={handleClearOrders}>
              Clear All Orders
            </button>
          </div>

          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-info">
                  <h3>{order.item}</h3>
                  <p className="order-date">{order.date}</p>
                  <p className="order-price">{order.price}</p>
                </div>
                <button 
                  className="delete-order-btn"
                  onClick={() => handleDeleteOrder(order.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="orders-total">
            <h3>Total: ₱{totalAmount.toFixed(2)}</h3>
          </div>
        </>
      )}
    </section>
  )
}

export default Orders

