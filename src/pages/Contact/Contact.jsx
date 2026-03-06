import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="page-header">
        <div className="page-header-bg">
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80" alt="Contact" />
          <div className="page-header-overlay" />
        </div>
        <div className="container page-header-content">
          <p className="section-label" style={{ color: 'var(--secondary-light)' }}>SAY HELLO</p>
          <h1 className="page-title">Contact Us</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <i className="fa-solid fa-chevron-right" />
            <span>Contact</span>
          </div>
        </div>
      </div>

      <div className="container contact-layout">
        {/* Info Cards */}
        <div className="contact-info-cards">
          {[
            {
              icon: 'fa-solid fa-location-dot',
              title: 'Our Address',
              lines: ['Nana Munjiyasar,', 'Rajkot – 360023, Gujarat, India'],
            },
            {
              icon: 'fa-solid fa-phone',
              title: 'Call Us',
              lines: ['+91 98120 03130', '+91 98120 03131'],
            },
            {
              icon: 'fa-solid fa-envelope',
              title: 'Email Us',
              lines: ['info@rugcraft.com', 'export@rugcraft.com'],
            },
            {
              icon: 'fa-solid fa-clock',
              title: 'Working Hours',
              lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed'],
            },
          ].map((card) => (
            <div key={card.title} className="contact-info-card">
              <div className="contact-card-icon"><i className={card.icon} /></div>
              <h4>{card.title}</h4>
              {card.lines.map((line, i) => <p key={i}>{line}</p>)}
            </div>
          ))}
        </div>

        {/* Form + Map */}
        <div className="contact-main-grid">
          {/* Form */}
          <div className="contact-form-wrap">
            <p className="section-label">SEND A MESSAGE</p>
            <h2 className="section-title">Get In Touch With Us</h2>
            <div className="divider" />

            {submitted ? (
              <div className="contact-success">
                <div className="success-icon"><i className="fa-solid fa-circle-check" /></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text" id="name" name="name"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email" id="email" name="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel" id="phone" name="phone"
                      placeholder="+1 234 567 8900"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select id="subject" name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="">Select a subject</option>
                      <option value="product">Product Inquiry</option>
                      <option value="quote">Request a Quote</option>
                      <option value="custom">Custom Order</option>
                      <option value="wholesale">Wholesale / B2B</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message" rows={6}
                    placeholder="Tell us about your requirements, order quantity, preferred materials, etc."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn-primary contact-submit">
                  Send Message <i className="fa-solid fa-paper-plane" />
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="contact-map-wrap">
            <div className="contact-map-label">
              <i className="fa-solid fa-map-location-dot" />
              <span>Find Us On The Map</span>
            </div>
            <iframe
              title="RugCraft Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14749.12534!2d70.7741!3d22.3039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98fb29e9a11%3A0x3adadc79490dd8fc!2sRajkot%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
