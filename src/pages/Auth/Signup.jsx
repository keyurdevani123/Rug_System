import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Auth.css'

export default function Signup() {
  const { register, ROLES } = useAuth()
  const navigate             = useNavigate()
  const [form, setForm]      = useState({ name: '', email: '', password: '', confirm: '', role: 'customer' })
  const [error, setError]    = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const result = register(form.name.trim(), form.email.trim(), form.password, form.role)
    setLoading(false)
    if (!result.ok) { setError(result.message); return }
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80" alt="" />
        <div className="auth-overlay" />
      </div>

      <div className="auth-container" style={{ maxWidth: 480 }}>
        <div className="auth-card">
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon"><i className="fa-solid fa-border-all" /></div>
            <div>
              <span className="auth-brand">RugCraft</span>
              <span className="auth-tagline">Premium Rugs &amp; Carpets</span>
            </div>
          </Link>

          <h1 className="auth-title">Create Account</h1>
          <p className="auth-sub">Join the RugCraft platform</p>

          {error && (
            <div className="auth-error">
              <i className="fa-solid fa-circle-exclamation" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {/* Full Name */}
            <div className="auth-field">
              <label htmlFor="name">Full Name</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-user auth-input-icon" />
                <input
                  id="name" name="name" type="text"
                  value={form.name} onChange={handleChange}
                  placeholder="John Doe" required autoComplete="name"
                />
              </div>
            </div>

            {/* Email */}
            <div className="auth-field">
              <label htmlFor="email">Email Address</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-envelope auth-input-icon" />
                <input
                  id="email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="you@example.com" required autoComplete="email"
                />
              </div>
            </div>

            {/* Role */}
            <div className="auth-field">
              <label htmlFor="role">Role</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-id-badge auth-input-icon" />
                <select id="role" name="role" value={form.role} onChange={handleChange}>
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password */}
            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-lock auth-input-icon" />
                <input
                  id="password" name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password} onChange={handleChange}
                  placeholder="Min. 6 characters" required autoComplete="new-password"
                />
                <button
                  type="button" className="auth-toggle-pass"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                >
                  <i className={`fa-solid ${showPass ? 'fa-eye-slash' : 'fa-eye'}`} />
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="auth-field">
              <label htmlFor="confirm">Confirm Password</label>
              <div className="auth-input-wrap">
                <i className="fa-solid fa-lock auth-input-icon" />
                <input
                  id="confirm" name="confirm"
                  type={showPass ? 'text' : 'password'}
                  value={form.confirm} onChange={handleChange}
                  placeholder="Repeat your password" required autoComplete="new-password"
                />
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <i className="fa-solid fa-spinner fa-spin" /> : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
