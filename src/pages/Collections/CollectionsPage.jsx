import React from 'react'
import { Link } from 'react-router-dom'
import Collections from '../../components/Collections/Collections'
import './CollectionsPage.css'

export default function CollectionsPage() {
  return (
    <div className="collections-page">
      {/* Hero */}
      <div className="page-header">
        <div className="page-header-bg">
          <img src="https://images.unsplash.com/photo-1589834390005-5d4d9a910f9b?w=1600&q=80" alt="Collections" />
          <div className="page-header-overlay" />
        </div>
        <div className="container page-header-content">
          <p className="section-label" style={{ color: 'var(--secondary-light)' }}>GALLERY</p>
          <h1 className="page-title">Our Collections</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <i className="fa-solid fa-chevron-right" />
            <span>Collections</span>
          </div>
        </div>
      </div>

      {/* Collections Component (filterable) */}
      <Collections />

      {/* CTA */}
      <section className="collections-page-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">GET STARTED</p>
          <h2 className="section-title">See something you like?</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ margin: '0 auto 32px' }}>
            Contact us today for pricing, samples, or to discuss a custom order for your space.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">
              Request Samples <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link to="/products" className="btn-outline">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
