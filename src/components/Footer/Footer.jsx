import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon"><i className="fa-solid fa-border-all" /></div>
              <div>
                <span className="footer-logo-brand">RugCraft</span>
                <span className="footer-logo-tag">Premium Rugs & Carpets</span>
              </div>
            </Link>
            <p className="footer-about">
              India's premiere rug and carpet manufacturer and exporter. We produce an extensive
              collection of home furnishings with passion, expertise, and creativity for clients
              in 53+ countries worldwide.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
            </div>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h4 className="footer-heading">Products</h4>
            <ul className="footer-links">
              <li><Link to="/products/carpets-rugs">Carpets &amp; Rugs</Link></li>
              <li><Link to="/products/cushions-throws">Cushions &amp; Throws</Link></li>
              <li><Link to="/products/poufs-ottomans">Poufs &amp; Ottomans</Link></li>
              <li><Link to="/products/accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Get In Touch</h4>
            <ul className="footer-contact">
              <li>
                <i className="fa-solid fa-location-dot" />
                <span>Nana Munjiyasar,<br />Rajkot – 360023, Gujarat, India</span>
              </li>
              <li>
                <i className="fa-solid fa-phone" />
                <a href="tel:+919812003130">+91 98120 03130</a>
              </li>
              <li>
                <i className="fa-solid fa-envelope" />
                <a href="mailto:info@rugcraft.com">info@rugcraft.com</a>
              </li>
            </ul>

            <div className="footer-newsletter">
              <p>Subscribe to our newsletter</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" aria-label="Email for newsletter" />
                <button type="submit"><i className="fa-solid fa-paper-plane" /></button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} RugCraft. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
            <Link to="#">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
