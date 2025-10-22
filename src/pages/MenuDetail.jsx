import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function MenuDetail() {
  const { itemId } = useParams()
  const navigate = useNavigate()

  // Menu items database
  const menuItems = {
    'espresso': {
      name: 'Espresso',
      description: 'Rich, bold, and perfectly balanced.',
      price: '₱85.00',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQxNv0tY9teWKFLQccd9jAm8CL2bQKkYm_qQ&s',
      ingredients: ['Premium coffee beans', 'Hot water'],
      details: 'Our signature espresso is made from carefully selected Arabica beans, roasted to perfection. Each shot delivers a bold, intense flavor with a smooth finish.'
    },
    'cappuccino': {
      name: 'Cappuccino',
      description: 'Creamy foam with a sprinkle of chocolate.',
      price: '₱75.00',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNQEopxsRTiAJ6VNFB_-rP9Rg6oGFqeXKdgQ&s',
      ingredients: ['Espresso', 'Steamed milk', 'Milk foam', 'Cocoa powder'],
      details: 'Classic Italian cappuccino with equal parts espresso, steamed milk, and velvety foam, topped with a dusting of cocoa.'
    },
    'iced-latte': {
      name: 'Iced Latte',
      description: 'Chilled espresso with creamy milk and ice.',
      price: '₱80.00',
      image: 'https://tastylicious.com/wp-content/uploads/2023/01/a-glass-of-iced-latte-on-a-wooden-table-1365x2048.jpg',
      ingredients: ['Espresso', 'Cold milk', 'Ice'],
      details: 'Refreshing iced latte perfect for hot days. Smooth espresso mixed with cold milk over ice.'
    },
    'mocha': {
      name: 'Mocha',
      description: 'Espresso, chocolate, and steamed milk.',
      price: '₱85.00',
      image: 'https://tse4.mm.bing.net/th/id/OIP.cA8RbfH_U-zAPKaqdUBO6AHaLH?pid=Api&P=0&h=180',
      ingredients: ['Espresso', 'Chocolate syrup', 'Steamed milk', 'Whipped cream'],
      details: 'Indulgent blend of rich espresso and premium chocolate, topped with whipped cream.'
    },
    'caramel-macchiato': {
      name: 'Caramel Macchiato',
      description: 'Espresso, vanilla, milk, and caramel drizzle.',
      price: '₱90.00',
      image: 'https://tse4.mm.bing.net/th/id/OIP.HWOs83z9ZOxQZnHpztJaxgHaKb?pid=Api&P=0&h=180',
      ingredients: ['Espresso', 'Vanilla syrup', 'Steamed milk', 'Caramel drizzle'],
      details: 'Sweet and creamy macchiato with vanilla-flavored milk and caramel sauce.'
    },
    'affogato': {
      name: 'Affogato',
      description: 'Espresso poured over vanilla ice cream.',
      price: '₱95.00',
      image: 'https://tse1.mm.bing.net/th/id/OIP.78mdTTcMdp61Ch0enXklyAHaHa?pid=Api&P=0&h=180s',
      ingredients: ['Espresso', 'Vanilla ice cream'],
      details: 'Italian dessert coffee combining hot espresso with cold vanilla ice cream.'
    },
    'flat-white': {
      name: 'Flat White',
      description: 'Smooth blend of espresso and steamed milk.',
      price: '₱80.00',
      image: 'https://tse1.mm.bing.net/th/id/OIP.Is6LWAyzibKdvtMscoEEWQHaFj?pid=Api&P=0&h=180',
      ingredients: ['Double espresso', 'Microfoam milk'],
      details: 'Velvety smooth coffee with a higher coffee-to-milk ratio than a latte.'
    },
    'americano': {
      name: 'Americano',
      description: 'Espresso with added hot water.',
      price: '₱65.00',
      image: 'https://tse2.mm.bing.net/th/id/OIP.MiiZqOen8-EgFmRfto5JZQHaGN?pid=Api&P=0&h=180',
      ingredients: ['Espresso', 'Hot water'],
      details: 'Simple yet satisfying. Espresso diluted with hot water for a lighter body.'
    },
    'matcha-latte': {
      name: 'Matcha Latte',
      description: 'Japanese matcha green tea with steamed milk.',
      price: '₱90.00',
      image: 'https://tse1.mm.bing.net/th/id/OIP.84lVnkIzYPAtYrVW5SuA3gHaIH?pid=Api&P=0&h=180',
      ingredients: ['Premium matcha powder', 'Steamed milk', 'Honey (optional)'],
      details: 'Traditional Japanese matcha whisked with creamy steamed milk for a smooth, earthy flavor.'
    },
    'hot-chocolate': {
      name: 'Hot Chocolate',
      description: 'Rich chocolate with steamed milk and cream.',
      price: '₱80.00',
      image: 'https://tse3.mm.bing.net/th/id/OIP.CYBlNR4p1UjdVowRKSFdwwHaHa?pid=Api&P=0&h=180',
      ingredients: ['Premium chocolate', 'Steamed milk', 'Whipped cream'],
      details: 'Decadent hot chocolate made with real chocolate, not powder. Topped with whipped cream.'
    }
  }

  const item = menuItems[itemId]

  if (!item) {
    return (
      <div className="menu-detail-container">
        <div className="menu-detail-card">
          <h2>Item Not Found</h2>
          <p>Sorry, we couldn't find that menu item.</p>
          <button className="cta" onClick={() => navigate('/menu')}>
            Back to Menu
          </button>
        </div>
      </div>
    )
  }

  const handleOrder = () => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.push({
      id: Date.now(),
      item: item.name,
      price: item.price,
      date: new Date().toLocaleString()
    })
    localStorage.setItem('orders', JSON.stringify(orders))
    alert(`Successfully ordered: ${item.name}!`)
    navigate('/orders')
  }

  return (
    <div className="menu-detail-container">
      <button className="back-btn" onClick={() => navigate('/menu')}>
        ← Back to Menu
      </button>
      
      <div className="menu-detail-card">
        <img src={item.image} alt={item.name} />
        <h1>{item.name}</h1>
        <p className="item-description">{item.description}</p>
        <div className="item-price">{item.price}</div>
        
        <div className="item-details">
          <h3>Details</h3>
          <p>{item.details}</p>
          
          <h3>Ingredients</h3>
          <ul>
            {item.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
        
        <button className="order-btn" onClick={handleOrder}>
          Order Now
        </button>
      </div>
    </div>
  )
}

export default MenuDetail

