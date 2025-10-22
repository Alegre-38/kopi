import React from 'react'

function About() {
  return (
    <section id="about">
      <h2>About Tambay Kopi</h2>
      <p>
        Tambay kopi is your neighborhood destination for artisan coffee, fresh pastries, 
        and a cozy atmosphere. Our beans are ethically sourced and roasted to perfection, 
        ensuring every cup is a memorable experience.
      </p>
      <span className="about-highlight">Serving smiles since 2024</span>
      
      <div className="about-details" style={{ marginTop: '2rem' }}>
        <h3 style={{ color: '#6d4c41', marginBottom: '1rem' }}>Our Story</h3>
        <p>
          Founded in 2024, Tambay Kopi started with a simple dream: to create a space 
          where coffee lovers can gather, relax, and enjoy expertly crafted beverages. 
          Our name "Tambay" means "to hang out" in Filipino, reflecting our mission 
          to be your favorite hangout spot.
        </p>
        
        <h3 style={{ color: '#6d4c41', marginTop: '2rem', marginBottom: '1rem' }}>Our Values</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>☕ Quality coffee from ethically sourced beans</li>
          <li style={{ marginBottom: '0.5rem' }}>🥐 Fresh pastries baked daily</li>
          <li style={{ marginBottom: '0.5rem' }}>🌱 Commitment to sustainability</li>
          <li style={{ marginBottom: '0.5rem' }}>❤️ Community-focused atmosphere</li>
        </ul>
      </div>
    </section>
  )
}

export default About

