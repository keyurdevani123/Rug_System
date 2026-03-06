import React from 'react'
import { Link } from 'react-router-dom'
import './CtaBanner.css'

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="cta-bg">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
          alt="Luxury rug interior"
          loading="lazy"
        />
        <div className="cta-overlay" />
      </div>
      <div className="container cta-content">
        <p className="section-label" style={{ color: 'var(--secondary-light)' }}>CUSTOM ORDERS</p>
        <h2 className="cta-title">Looking for Custom Rug Designs?</h2>
        <p className="cta-desc">
          Tell us your vision — size, color, pattern, and material — and our expert craftsmen will bring it to life. 
          We accept bulk orders for retailers, wholesalers, and interior designers worldwide.
        </p>
        <div className="cta-actions">
          <Link to="/contact" className="btn-gold">
            Request a Custom Quote <i className="fa-solid fa-arrow-right" />
          </Link>
          <Link to="/products" className="btn-outline-white">
            Browse Catalogue
          </Link>
        </div>
      </div>
    </section>
  )
}
