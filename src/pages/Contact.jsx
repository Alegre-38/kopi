import React, { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name.trim()) {
      alert('Name is required.')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      alert('Valid email is required.')
      return
    }
    if (!formData.message.trim()) {
      alert('Message is required.')
      return
    }

    // Save to localStorage (in real app, send to backend)
    const messages = JSON.parse(localStorage.getItem('messages') || '[]')
    messages.push({
      ...formData,
      date: new Date().toLocaleString()
    })
    localStorage.setItem('messages', JSON.stringify(messages))

    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <p>We'd love to hear from you! Reach out for orders, feedback, or just to say hello.</p>
      
      <div className="contact-info">
        <div>
          <span className="icon">📞</span> 0949 576 3783
        </div>
        <div>
          <span className="icon">✉️</span> Tambay@TambayKopi.com
        </div>
        <div>
          <span className="icon">📍</span> 50 stonino Hood
        </div>
      </div>

      {submitted && (
        <div className="success-message">
          Thank you for your message! We'll get back to you soon.
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input 
          id="name"
          name="name"
          type="text" 
          value={formData.name}
          onChange={handleChange}
          required 
        />
        
        <label htmlFor="email">Email</label>
        <input 
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required 
        />
        
        <label htmlFor="message">Message</label>
        <textarea 
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
        />
        
        <button type="submit">Send Message</button>
      </form>
    </section>
  )
}

export default Contact

