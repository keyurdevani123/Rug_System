import React from 'react'
import './Partners.css'

const partners = [
  { name: 'ALDI',        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Aldi_Nord_Logo.svg/200px-Aldi_Nord_Logo.svg.png' },
  { name: 'LIDL',        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Lidl-Logo.svg/200px-Lidl-Logo.svg.png' },
  { name: 'IKEA',        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/200px-Ikea_logo.svg.png' },
  { name: 'Target',      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Target_Corporation_logo_%28vector%29.svg/200px-Target_Corporation_logo_%28vector%29.svg.png' },
  { name: 'Wayfair',     logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Wayfair_Logo.svg/200px-Wayfair_Logo.svg.png' },
  { name: 'Amazon',      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png' },
  { name: 'Home Depot',  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/TheHomeDepot.svg/200px-TheHomeDepot.svg.png' },
  { name: 'Walmart',     logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Walmart_logo.svg/200px-Walmart_logo.svg.png' },
]

const certifications = [
  { name: 'ISO 9001',   icon: 'fa-solid fa-shield-halved',   desc: 'Quality Management' },
  { name: 'OEKO-TEX',  icon: 'fa-solid fa-leaf',             desc: 'Eco Certified' },
  { name: 'GOTS',       icon: 'fa-solid fa-seedling',         desc: 'Organic Textile' },
  { name: 'BSCI',       icon: 'fa-solid fa-people-carry-box', desc: 'Social Compliance' },
]

export default function Partners() {
  return (
    <section className="partners">
      <div className="container">
        <div className="partners-header">
          <p className="section-label">TRUSTED WORLDWIDE</p>
          <h2 className="section-title">Our Business Partners</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Supplying premium handcrafted rugs to leading retailers and brands across 53+ countries.
          </p>
        </div>
        <div className="partners-track-wrap">
          <div className="partners-track">
            {[...partners, ...partners].map((p, i) => (
              <div key={i} className="partner-logo">
                <img src={p.logo} alt={p.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
