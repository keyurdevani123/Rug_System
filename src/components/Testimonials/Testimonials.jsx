import React, { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Kristina Lee',
    role: 'International Retailer, USA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    text: "RugCraft's rich design sense, painstaking work, and quality-oriented approach to manufacturing has won them a loyal customer base. Our customers absolutely love their products and we continue to get the best and top designs from them frequently.",
  },
  {
    id: 2,
    name: 'Pablo Gusterio',
    role: 'Importer, Spain',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    text: "I have been in the rugs business for a while now, and the feedback from my customers for the rugs and carpets by RugCraft has been outstanding! I've always been proud of the products they manufacture, and my customers seem to agree.",
  },
  {
    id: 3,
    name: 'Anna Paulina',
    role: 'Sourcing Agent, Europe',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
    rating: 5,
    text: "The products are beautiful — only the best in the manufacturing and exporting industry. Quality of the rugs, carpets and cushions is excellent, delivery is always on time and prices are right. We look forward to long-term work with them!",
  },
  {
    id: 4,
    name: 'James Holloway',
    role: 'Interior Designer, UK',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    rating: 5,
    text: "Working with RugCraft has been a pleasure from start to finish. Their attention to detail in every single product is remarkable, and their customer service team is always responsive and professional.",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section className="testimonials">
      {/* Background Pattern */}
      <div className="testimonials-bg" />

      <div className="container">
        {/* Header */}
        <div className="testimonials-header">
          <p className="section-label" style={{ color: 'var(--secondary-light)' }}>TESTIMONIALS</p>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>What Our Clients Say</h2>
          <div className="divider center" />
        </div>

        {/* Slide */}
        <div className="testimonial-slider">
          <div className="testimonial-card" key={t.id}>
            <div className="quote-icon"><i className="fa-solid fa-quote-left" /></div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-stars">
              {Array.from({ length: t.rating }).map((_, i) => (
                <i key={i} className="fa-solid fa-star" />
              ))}
            </div>
            <div className="testimonial-author">
              <img src={t.avatar} alt={t.name} className="author-avatar" />
              <div>
                <strong className="author-name">{t.name}</strong>
                <span className="author-role">{t.role}</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="testimonial-controls">
            <button className="ts-arrow" onClick={prev} aria-label="Previous">
              <i className="fa-solid fa-chevron-left" />
            </button>
            <div className="ts-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`ts-dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="ts-arrow" onClick={next} aria-label="Next">
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>

        {/* Grid preview - all testimonials at bottom */}
        <div className="testimonials-mini-grid">
          {testimonials.map((tm, i) => (
            <button
              key={tm.id}
              className={`mini-card${i === current ? ' active' : ''}`}
              onClick={() => setCurrent(i)}
            >
              <img src={tm.avatar} alt={tm.name} />
              <div>
                <strong>{tm.name}</strong>
                <span>{tm.role}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
