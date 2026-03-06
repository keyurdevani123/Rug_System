import React from 'react'
import { Link } from 'react-router-dom'
import './Categories.css'

const categories = [
  {
    id: 1,
    slug: 'carpets-rugs',
    title: 'Carpets & Rugs',
    desc: 'Oriental, geometric, distressed, high-low, shag and dhurrie styles crafted from premium materials.',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80',
    icon: 'fa-solid fa-border-all',
    count: '240+ Designs',
  },
  {
    id: 2,
    slug: 'cushions-throws',
    title: 'Cushions & Throws',
    desc: 'On-trend embroidery, printing and plain dyed cushions suited for indoor and outdoor use.',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&q=80',
    icon: 'fa-solid fa-couch',
    count: '180+ Designs',
  },
  {
    id: 3,
    slug: 'poufs-ottomans',
    title: 'Poufs & Ottomans',
    desc: 'Embroidered, printed, and plain dyed poufs for outdoor and indoor styling.',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
    icon: 'fa-solid fa-cube',
    count: '90+ Designs',
  },
  {
    id: 4,
    slug: 'accessories',
    title: 'Accessories',
    desc: 'Hand-woven, braided, crochet and macrame accessories for indoor and outdoor styling.',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&q=80',
    icon: 'fa-solid fa-basket-shopping',
    count: '120+ Designs',
  },
]

export default function Categories() {
  return (
    <section className="categories">
      <div className="container">
        {/* Header */}
        <div className="categories-header">
          <p className="section-label">OUR PRODUCTS</p>
          <h2 className="section-title">Featured Product Categories</h2>
          <div className="divider" />
          <p className="section-desc">
            Explore our extensive collection of home furnishings crafted with passion, expertise, and creativity to suit every space.
          </p>
        </div>

        {/* Grid */}
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link to={`/products/${cat.slug}`} key={cat.id} className="cat-card">
              <div className="cat-img-wrap">
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="cat-overlay">
                  <span className="cat-explore">
                    Explore <i className="fa-solid fa-arrow-right" />
                  </span>
                </div>
              </div>
              <div className="cat-body">
                <div className="cat-icon">
                  <i className={cat.icon} />
                </div>
                <div>
                  <h3 className="cat-title">{cat.title}</h3>
                  <p className="cat-count">{cat.count}</p>
                  <p className="cat-desc">{cat.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="categories-cta">
          <Link to="/products" className="btn-primary">
            View All Products <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  )
}
