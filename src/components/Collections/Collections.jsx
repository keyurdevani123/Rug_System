import React, { useState } from 'react'
import './Collections.css'

const ALL_ITEMS = [
  { id: 1,  cat: 'rugs',     title: 'Wool Kilim Rug',       badge: 'New',  image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80' },
  { id: 2,  cat: 'cushions', title: 'Boho Cushion Set',      badge: 'Hot',  image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=500&q=80' },
  { id: 3,  cat: 'rugs',     title: 'Persian Classic Rug',   badge: '',     image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&q=80' },
  { id: 4,  cat: 'poufs',    title: 'Handwoven Pouf',        badge: 'New',  image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&q=80' },
  { id: 5,  cat: 'rugs',     title: 'Geometric Cotton Rug',  badge: '',     image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=500&q=80' },
  { id: 6,  cat: 'cushions', title: 'Embroidered Throw',     badge: '',     image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500&q=80' },
  { id: 7,  cat: 'accessories', title: 'Macramé Basket',       badge: 'New',  image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=500&q=80' },
  { id: 8,  cat: 'rugs',     title: 'Shaggy Plush Carpet',   badge: 'Hot',  image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=500&q=80' },
  { id: 9,  cat: 'poufs',    title: 'Leather Ottoman',       badge: '',     image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80' },
  { id: 10, cat: 'accessories', title: 'Woven Wall Hanging',    badge: '',     image: 'https://images.unsplash.com/photo-1571104508999-893933ded431?w=500&q=80' },
  { id: 11, cat: 'cushions', title: 'Printed Cushion Cover', badge: 'Hot',  image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=500&q=80' },
  { id: 12, cat: 'rugs',     title: 'Jute Braided Rug',      badge: '',     image: 'https://images.unsplash.com/photo-1589834390005-5d4d9a910f9b?w=500&q=80' },
]

const FILTERS = [
  { key: 'all',         label: 'All' },
  { key: 'rugs',        label: 'Carpets & Rugs' },
  { key: 'cushions',    label: 'Cushions' },
  { key: 'poufs',       label: 'Poufs' },
  { key: 'accessories', label: 'Accessories' },
]

export default function Collections() {
  const [active, setActive] = useState('all')

  const items = active === 'all' ? ALL_ITEMS : ALL_ITEMS.filter((i) => i.cat === active)

  return (
    <section className="collections">
      <div className="container">
        {/* Header */}
        <div className="collections-header">
          <p className="section-label">EXPLORE</p>
          <h2 className="section-title">Our Top Collections</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ margin: '0 auto' }}>
            A myriad of collections ranging from traditional and modern, braided, machine & hand woven, and macrame to suit any space.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="collections-filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`filter-btn${active === f.key ? ' active' : ''}`}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="collections-grid">
          {items.map((item) => (
            <div key={item.id} className="collection-item">
              <div className="col-img-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
                {item.badge && (
                  <span className={`col-badge badge ${item.badge === 'New' ? 'badge-new' : 'badge-hot'}`}>
                    {item.badge}
                  </span>
                )}
                <div className="col-hover">
                  <button className="col-quick-view">
                    <i className="fa-solid fa-eye" /> Quick View
                  </button>
                </div>
              </div>
              <p className="col-title">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
