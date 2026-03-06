import React from 'react'
import './WhyUs.css'

const features = [
  {
    icon: 'fa-solid fa-medal',
    title: 'Premium Quality',
    desc: 'Every piece is crafted from the finest materials, ensuring durability and lasting beauty for years to come.',
  },
  {
    icon: 'fa-solid fa-pencil-ruler',
    title: 'Custom Designs',
    desc: 'Our design team works closely with clients to create bespoke patterns tailored to any interior vision.',
  },
  {
    icon: 'fa-solid fa-truck-fast',
    title: 'On-Time Delivery',
    desc: 'We maintain strict production timelines and global logistics partnerships for reliable on-time delivery.',
  },
  {
    icon: 'fa-solid fa-leaf',
    title: 'Eco-Friendly',
    desc: 'Certified sustainable processes with non-toxic dyes and recycled fibers — kind to your home and the planet.',
  },
  {
    icon: 'fa-solid fa-certificate',
    title: 'Certified Exporter',
    desc: 'Social, environmental and quality certifications give our global partners complete confidence in our brand.',
  },
  {
    icon: 'fa-solid fa-headset',
    title: '24/7 Support',
    desc: 'Our dedicated account managers are always available to assist with queries, samples, and order tracking.',
  },
]

const stats = [
  { value: '25+', label: 'Years Experience', icon: 'fa-solid fa-clock-rotate-left' },
  { value: '53+', label: 'Countries Served',  icon: 'fa-solid fa-globe' },
  { value: '1K+', label: 'Product Designs',   icon: 'fa-solid fa-swatchbook' },
  { value: '200+', label: 'Happy Clients',    icon: 'fa-solid fa-face-smile' },
]

export default function WhyUs() {
  return (
    <>
      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-icon"><i className={s.icon} /></div>
              <strong className="stat-value">{s.value}</strong>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us">
        <div className="container">
          <div className="why-us-layout">
            {/* Left Image */}
            <div className="why-us-visual">
              <div className="visual-main">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=700&q=80"
                  alt="Rug craftsmanship"
                  loading="lazy"
                />
              </div>
              <div className="visual-float">
                <img
                  src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&q=80"
                  alt="Rug detail"
                  loading="lazy"
                />
              </div>
              <div className="visual-badge">
                <span className="vb-number">25+</span>
                <span className="vb-text">Years of<br />Excellence</span>
              </div>
            </div>

            {/* Right Content */}
            <div className="why-us-content">
              <p className="section-label">WHY RUGCRAFT?</p>
              <h2 className="section-title">Why Choose RugCraft for Your Home Textiles?</h2>
              <div className="divider" />
              <p className="section-desc">
                We specialise in manufacturing and exporting a variety of home textile products with
                passion, expertise, and creativity for our innovative customers across the globe.
              </p>

              <div className="features-grid">
                {features.map((feat) => (
                  <div key={feat.title} className="feature-card">
                    <div className="feature-icon">
                      <i className={feat.icon} />
                    </div>
                    <div>
                      <h4 className="feature-title">{feat.title}</h4>
                      <p className="feature-desc">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
