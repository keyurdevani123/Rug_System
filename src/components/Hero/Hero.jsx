import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85',
    tag: 'New Collection 2026',
    title: 'Weaving Dreams\n& Creating Wonders',
    desc: 'Discover our premium handcrafted rugs and carpets — where every thread tells a story of artistry and tradition.',
    cta: { label: 'Explore Collection', path: '/products' },
    ctaSecond: { label: 'About Us', path: '/about' },
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=85',
    tag: 'Handcrafted Excellence',
    title: 'Timeless Designs\nFor Modern Spaces',
    desc: 'From oriental classics to contemporary geometrics — our rugs bring warmth, color, and character to every room.',
    cta: { label: 'View Carpets', path: '/products/carpets-rugs' },
    ctaSecond: { label: 'Our Collections', path: '/collections' },
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=85',
    tag: 'Global Presence',
    title: 'Exported to\n53+ Countries',
    desc: 'Trusted by retailers and wholesalers worldwide, RugCraft delivers quality home textiles with passion and precision.',
    cta: { label: 'Contact Us', path: '/contact' },
    ctaSecond: { label: 'Our Story', path: '/about' },
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => goNext(), 5500)
    return () => clearInterval(timer)
  }, [current])

  const goTo = (idx) => {
    if (animating || idx === current) return
    setAnimating(true)
    setTimeout(() => { setCurrent(idx); setAnimating(false) }, 400)
  }
  const goNext = () => goTo((current + 1) % slides.length)
  const goPrev = () => goTo((current - 1 + slides.length) % slides.length)

  const slide = slides[current]

  return (
    <section className="hero">
      {/* Background */}
      <div className={`hero-bg${animating ? ' fade-out' : ''}`}>
        <img src={slide.image} alt={slide.title} loading="eager" />
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="container hero-content">
        <div className={`hero-text${animating ? ' slide-out' : ' slide-in'}`}>
          <span className="hero-tag">
            <i className="fa-solid fa-star" /> {slide.tag}
          </span>
          <h1 className="hero-title">
            {slide.title.split('\n').map((line, i) => (
              <span key={i}>{line}{i < slide.title.split('\n').length - 1 && <br />}</span>
            ))}
          </h1>
          <p className="hero-desc">{slide.desc}</p>
          <div className="hero-actions">
            <Link to={slide.cta.path} className="btn-primary">
              {slide.cta.label} <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link to={slide.ctaSecond.path} className="btn-outline-white">
              {slide.ctaSecond.label}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {[
            { value: '25+', label: 'Years Experience' },
            { value: '53+', label: 'Countries Served' },
            { value: '1000+', label: 'Product Designs' },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <button className="hero-arrow hero-arrow-prev" onClick={goPrev} aria-label="Previous">
        <i className="fa-solid fa-chevron-left" />
      </button>
      <button className="hero-arrow hero-arrow-next" onClick={goNext} aria-label="Next">
        <i className="fa-solid fa-chevron-right" />
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <span>Scroll Down</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
