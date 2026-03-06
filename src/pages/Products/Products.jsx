import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import './Products.css'

const ALL_PRODUCTS = [
  // Carpets & Rugs
  { id: 1,  cat: 'carpets-rugs',    title: 'Persian Medallion Rug',   price: '$180–$420',  size: '5×8, 8×10, 9×12', badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80', material: 'Wool' },
  { id: 2,  cat: 'carpets-rugs',    title: 'Geometric Cotton Carpet', price: '$120–$280',  size: '4×6, 5×8, 8×10',  badge: 'New',        image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&q=80', material: 'Cotton' },
  { id: 3,  cat: 'carpets-rugs',    title: 'Boho Kilim Dhurrie',      price: '$90–$220',   size: '3×5, 5×8, 6×9',  badge: '',           image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', material: 'Jute/Cotton' },
  { id: 4,  cat: 'carpets-rugs',    title: 'Shaggy Plush Carpet',     price: '$200–$480',  size: '5×8, 8×10',       badge: 'Hot',        image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&q=80', material: 'Polyester' },
  { id: 5,  cat: 'carpets-rugs',    title: 'Jute Braided Rug',        price: '$80–$180',   size: '4×6, 6×9',        badge: '',           image: 'https://images.unsplash.com/photo-1589834390005-5d4d9a910f9b?w=600&q=80', material: 'Jute' },
  { id: 6,  cat: 'carpets-rugs',    title: 'Vintage Distressed Rug',  price: '$160–$360',  size: '5×8, 8×10, 9×12', badge: 'New',        image: 'https://images.unsplash.com/photo-1571104508999-893933ded431?w=600&q=80', material: 'Wool Blend' },
  // Cushions & Throws
  { id: 7,  cat: 'cushions-throws', title: 'Boho Embroidered Cushion',price: '$24–$48',    size: '16×16, 18×18',    badge: 'Hot',        image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=600&q=80', material: 'Cotton' },
  { id: 8,  cat: 'cushions-throws', title: 'Handmade Throw Blanket',  price: '$55–$110',   size: '50×60, 60×80',    badge: 'New',        image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&q=80', material: 'Wool' },
  { id: 9,  cat: 'cushions-throws', title: 'Printed Outdoor Cushion', price: '$18–$36',    size: '14×14, 16×16',    badge: '',           image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=600&q=80', material: 'Polyester' },
  { id: 10, cat: 'cushions-throws', title: 'Block Print Cushion Set', price: '$38–$75',    size: '18×18 (set of 2)',badge: '',           image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80', material: 'Cotton' },
  // Poufs & Ottomans
  { id: 11, cat: 'poufs-ottomans',  title: 'Handwoven Floor Pouf',    price: '$85–$140',   size: '18×18×13"',       badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80', material: 'Cotton' },
  { id: 12, cat: 'poufs-ottomans',  title: 'Leather Ottoman',         price: '$120–$220',  size: '15×15×15"',       badge: '',           image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80', material: 'Leather' },
  { id: 13, cat: 'poufs-ottomans',  title: 'Macramé Pouf',            price: '$70–$130',   size: '16×16×12"',       badge: 'New',        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', material: 'Cotton Rope' },
  // Accessories
  { id: 14, cat: 'accessories',     title: 'Macramé Basket Set',      price: '$45–$90',    size: 'S, M, L',         badge: 'New',        image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&q=80', material: 'Cotton Rope' },
  { id: 15, cat: 'accessories',     title: 'Woven Wall Hanging',      price: '$55–$130',   size: '24", 36", 48"',   badge: '',           image: 'https://images.unsplash.com/photo-1571104508999-893933ded431?w=600&q=80', material: 'Wool/Cotton' },
  { id: 16, cat: 'accessories',     title: 'Jute Storage Basket',     price: '$30–$60',    size: 'S, M, L, XL',     badge: 'Hot',        image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80', material: 'Jute' },
]

const CATS = [
  { key: 'all',              label: 'All Products' },
  { key: 'carpets-rugs',     label: 'Carpets & Rugs' },
  { key: 'cushions-throws',  label: 'Cushions & Throws' },
  { key: 'poufs-ottomans',   label: 'Poufs & Ottomans' },
  { key: 'accessories',      label: 'Accessories' },
]

export default function Products() {
  const { category } = useParams()
  const [activeCat, setActiveCat] = useState(category || 'all')
  const [search, setSearch]     = useState('')

  const filtered = ALL_PRODUCTS
    .filter((p) => activeCat === 'all' || p.cat === activeCat)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="products-page">
      {/* Page Title */}
      <div className="products-page-top">
        <div className="container">
          <h1 className="products-page-heading">Our Products</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <i className="fa-solid fa-chevron-right" />
            <span>Products</span>
          </div>
        </div>
      </div>

      <div className="container products-layout">
        {/* Sidebar */}
        <aside className="products-sidebar">
          <div className="sidebar-box">
            <h4 className="sidebar-heading">Categories</h4>
            <ul className="sidebar-cats">
              {CATS.map((c) => (
                <li key={c.key}>
                  <button
                    className={`sidebar-cat-btn${activeCat === c.key ? ' active' : ''}`}
                    onClick={() => setActiveCat(c.key)}
                  >
                    {c.label}
                    <span className="cat-count-badge">
                      {c.key === 'all' ? ALL_PRODUCTS.length : ALL_PRODUCTS.filter((p) => p.cat === c.key).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials filter box */}
          <div className="sidebar-box">
            <h4 className="sidebar-heading">Materials</h4>
            <ul className="sidebar-materials">
              {['Wool', 'Cotton', 'Jute', 'Polyester', 'Leather', 'Cotton Rope'].map((m) => (
                <li key={m}>
                  <label className="mat-check">
                    <input type="checkbox" />
                    <span>{m}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Request Quote */}
          <div className="sidebar-cta">
            <i className="fa-solid fa-tags" />
            <h4>Need Custom Design?</h4>
            <p>We create bespoke rugs for any interior vision.</p>
            <Link to="/contact" className="btn-primary btn-sm">
              Get Quote
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="products-main">
          {/* Search & Sort */}
          <div className="products-toolbar">
            <div className="products-search">
              <i className="fa-solid fa-magnifying-glass" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>
            <p className="products-count">{filtered.length} products found</p>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="products-grid">
              {filtered.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-img-wrap">
                    <img src={product.image} alt={product.title} loading="lazy" />
                    {product.badge && (
                      <span className={`product-badge badge ${product.badge === 'New' ? 'badge-new' : product.badge === 'Hot' ? 'badge-hot' : 'badge-bestseller'}`}>
                        {product.badge}
                      </span>
                    )}
                    <div className="product-hover">
                      <button className="product-inquiry">
                        <i className="fa-solid fa-envelope" /> Send Inquiry
                      </button>
                    </div>
                  </div>
                  <div className="product-info">
                    <span className="product-material">{product.material}</span>
                    <h3 className="product-title">{product.title}</h3>
                    <div className="product-meta">
                      <span className="product-size"><i className="fa-solid fa-ruler-combined" /> {product.size}</span>
                      <span className="product-price">{product.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <i className="fa-solid fa-search" />
              <p>No products found for "<strong>{search}</strong>"</p>
              <button onClick={() => setSearch('')} className="btn-outline">Clear Search</button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
