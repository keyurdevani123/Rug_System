import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate   = useNavigate()
  const [form, setForm]     = useState({ email: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = login(form.email.trim(), form.password)
    setLoading(false)
    if (!result.ok) { setError(result.message); return }
    navigate('/')
  }

  return (
    <div className="auth-page">
      {/* Background */}
      <div className="auth-bg">
        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80" alt="" />
        <div className="auth-overlay" />
      </div>

      <div className="auth-container">
        {/* Card */}
        <div className="auth-card">
          {/* Logo */}
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon"><i className="fa-solid fa-border-all" /></div>
            <div>
              <span className="auth-brand">RugCraft</span>
              <span className="auth-tagline">Premium Rugs &amp; Carpets</span>
            </div>
          </Link>

          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-sub">Sign in to your account to continue</p>

          {error && (
            <div className="auth-error">
              <i className="fa-solid fa-circle-exclamation" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {/* Email */}
            <div className="auth-field">
              <label htmlFor="email">Email Address</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-envelope auth-input-icon" />
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-lock auth-input-icon" />
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="auth-toggle-pass"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                >
                  <i className={`fa-solid ${showPass ? 'fa-eye-slash' : 'fa-eye'}`} />
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <i className="fa-solid fa-spinner fa-spin" /> : 'Sign In'}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  )
}