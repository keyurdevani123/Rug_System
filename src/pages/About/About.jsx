import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const team = [
  { name: 'Rajesh Kumar',   role: 'Founder & CEO',    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80' },
  { name: 'Priya Sharma',   role: 'Head of Design',   image: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=300&q=80' },
  { name: 'Amit Verma',     role: 'Export Manager',   image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
  { name: 'Sunita Devi',    role: 'Master Weaver',    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80' },
]

const milestones = [
  { year: '2000', event: 'Founded as a small artisan workshop in Panipat, Haryana.' },
  { year: '2005', event: 'First international export order to Germany and the UK.' },
  { year: '2010', event: 'Expanded to 5,000 sq.ft. manufacturing facility.' },
  { year: '2015', event: 'Received ISO 9001 and OEKO-TEX® certifications.' },
  { year: '2018', event: 'Reached milestone of exporting to 30+ countries.' },
  { year: '2022', event: 'Launched new product lines — Poufs, Accessories & Macramé.' },
  { year: '2026', event: 'Now proudly serving 53+ countries with 1,000+ designs.' },
]

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="page-header">
        <div className="page-header-bg">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80" alt="About Us" />
          <div className="page-header-overlay" />
        </div>
        <div className="container page-header-content">
          <p className="section-label" style={{ color: 'var(--secondary-light)' }}>WHO WE ARE</p>
          <h1 className="page-title">About RugCraft</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <i className="fa-solid fa-chevron-right" />
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="about-story">
        <div className="container about-story-layout">
          <div className="about-images">
            <div className="about-img-main">
              <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=700&q=80" alt="Our workshop" loading="lazy" />
            </div>
            <div className="about-img-float">
              <img src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&q=80" alt="Craftsmanship detail" loading="lazy" />
            </div>
            <div className="about-exp-badge">
              <span>25+</span>
              <span>Years<br />Excellence</span>
            </div>
          </div>

          <div className="about-story-text">
            <p className="section-label">OUR STORY</p>
            <h2 className="section-title">Crafting Excellence Since 2000</h2>
            <div className="divider" />
            <p className="section-desc">
              RugCraft was born in the textile heartland of Panipat, Haryana — India's hub for handcrafted home furnishings.
              What began as a small family workshop has grown into a globally trusted manufacturer and exporter of premium rugs,
              carpets, cushions, poufs, and accessories.
            </p>
            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: 1.8, marginTop: 16, marginBottom: 32 }}>
              Today, we serve over 53 countries and maintain long-standing partnerships with leading retailers across Europe,
              North America, Australia, and beyond. Every product we create carries the hallmark of dedicated craftsmanship,
              ethical production, and modern design sensibility.
            </p>
            <div className="about-values">
              {[
                { icon: 'fa-solid fa-hand-holding-heart', label: 'Made with Love' },
                { icon: 'fa-solid fa-earth-europe',       label: 'Global Exports' },
                { icon: 'fa-solid fa-leaf',               label: 'Eco Certified' },
              ].map((v) => (
                <div key={v.label} className="about-value">
                  <i className={v.icon} />
                  <span>{v.label}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn-primary">
              Work With Us <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="section-label">MILESTONES</p>
            <h2 className="section-title">Our Journey</h2>
            <div className="divider center" />
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item${i % 2 === 0 ? ' left' : ' right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <span className="timeline-year">{m.year}</span>
                  <p className="timeline-event">{m.event}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="section-label">THE PEOPLE</p>
            <h2 className="section-title">Meet Our Team</h2>
            <div className="divider center" />
          </div>
          <div className="team-grid">
            {team.map((m) => (
              <div key={m.name} className="team-card">
                <div className="team-img">
                  <img src={m.image} alt={m.name} loading="lazy" />
                </div>
                <div className="team-info">
                  <h4>{m.name}</h4>
                  <span>{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
