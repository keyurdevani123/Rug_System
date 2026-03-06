import React from 'react'
import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="nf-content">
        <div className="nf-icon"><i className="fa-solid fa-rug" /></div>
        <h1 className="nf-code">404</h1>
        <h2 className="nf-title">Page Not Found</h2>
        <p className="nf-desc">
          Looks like this page got rolled up! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          <i className="fa-solid fa-house" /> Back to Home
        </Link>
      </div>
    </div>
  )
}
