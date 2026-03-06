import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ROLE_CONFIG = {
  admin: {
    label: 'Admin',
    color: '#8B1A1A',
    icon:  'fa-solid fa-shield-halved',
    items: [
      { icon: 'fa-solid fa-users',         label: 'User Management',    desc: 'View and manage all platform users' },
      { icon: 'fa-solid fa-chart-line',    label: 'Analytics',          desc: 'Sales, traffic, and production reports' },
      { icon: 'fa-solid fa-gear',          label: 'System Settings',    desc: 'Configure platform preferences' },
      { icon: 'fa-solid fa-database',      label: 'Data Management',    desc: 'Export and manage all data' },
    ],
  },
  factory_manager: {
    label: 'Factory Manager',
    color: '#b05a00',
    icon:  'fa-solid fa-industry',
    items: [
      { icon: 'fa-solid fa-list-check',    label: 'Production Queue',   desc: 'Active orders in production' },
      { icon: 'fa-solid fa-people-group',  label: 'Worker Assignment',  desc: 'Assign tasks to workers' },
      { icon: 'fa-solid fa-chart-bar',     label: 'Output Reports',     desc: 'Daily and weekly output metrics' },
      { icon: 'fa-solid fa-triangle-exclamation', label: 'Issue Tracker', desc: 'Quality and production issues' },
    ],
  },
  worker: {
    label: 'Worker',
    color: '#0055a0',
    icon:  'fa-solid fa-person-digging',
    items: [
      { icon: 'fa-solid fa-clipboard-list', label: 'My Tasks',           desc: 'View assigned production tasks' },
      { icon: 'fa-solid fa-clock',          label: 'Attendance',         desc: 'Check-in / check-out records' },
      { icon: 'fa-solid fa-circle-check',   label: 'Completed Work',     desc: 'History of completed items' },
    ],
  },
  order_manager: {
    label: 'Order Manager',
    color: '#006b3c',
    icon:  'fa-solid fa-file-invoice',
    items: [
      { icon: 'fa-solid fa-cart-shopping', label: 'Incoming Orders',    desc: 'Review and process new orders' },
      { icon: 'fa-solid fa-truck',         label: 'Shipment Tracking',  desc: 'Monitor dispatch and delivery' },
      { icon: 'fa-solid fa-address-book',  label: 'Customers',          desc: 'Manage customer relationships' },
      { icon: 'fa-solid fa-file-lines',    label: 'Order Reports',      desc: 'Monthly order summaries' },
    ],
  },
  inventory_manager: {
    label: 'Inventory Manager',
    color: '#5c3566',
    icon:  'fa-solid fa-boxes-stacked',
    items: [
      { icon: 'fa-solid fa-warehouse',     label: 'Stock Overview',     desc: 'View current stock levels' },
      { icon: 'fa-solid fa-plus-circle',   label: 'Add Stock',          desc: 'Log new raw material arrivals' },
      { icon: 'fa-solid fa-bell',          label: 'Low Stock Alerts',   desc: 'Items below reorder threshold' },
      { icon: 'fa-solid fa-rotate',        label: 'Reorder Requests',   desc: 'Submit purchase requests' },
    ],
  },
  designer: {
    label: 'Designer',
    color: '#7b3f00',
    icon:  'fa-solid fa-palette',
    items: [
      { icon: 'fa-solid fa-images',        label: 'My Designs',         desc: 'View and manage rug designs' },
      { icon: 'fa-solid fa-pencil',        label: 'New Design',         desc: 'Start a new rug design project' },
      { icon: 'fa-solid fa-comment-dots',  label: 'Client Feedback',    desc: 'View feedback on designs' },
      { icon: 'fa-solid fa-swatchbook',    label: 'Colour Library',     desc: 'Browse dye colours and patterns' },
    ],
  },
  customer: {
    label: 'Customer',
    color: '#1a6670',
    icon:  'fa-solid fa-star',
    items: [
      { icon: 'fa-solid fa-bag-shopping',  label: 'Browse Products',    desc: 'Explore our rug collections' },
      { icon: 'fa-solid fa-heart',         label: 'Wishlist',           desc: 'Saved products and collections' },
      { icon: 'fa-solid fa-truck',         label: 'My Orders',          desc: 'Track existing orders' },
      { icon: 'fa-solid fa-headset',       label: 'Support',            desc: 'Chat or call our team' },
    ],
  },
}

export default function Dashboard() {
  const { user, logout, ROLES } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', padding: '40px' }}>
        <div style={{ textAlign: 'center' }}>
          <i className="fa-solid fa-lock" style={{ fontSize: '3rem', color: '#C9A050', marginBottom: 16 }} />
          <h2 style={{ fontFamily: 'Playfair Display, serif', marginBottom: 12 }}>Access Required</h2>
          <p style={{ color: '#666', marginBottom: 24 }}>Please sign in to access your dashboard.</p>
          <Link to="/login" className="btn-primary">Sign In</Link>
        </div>
      </div>
    )
  }

  const cfg = ROLE_CONFIG[user.role] || ROLE_CONFIG.customer
  const roleLabel = ROLES.find((r) => r.value === user.role)?.label || user.role

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="dash-page">
      {/* Header */}
      <div className="dash-header" style={{ '--role-color': cfg.color }}>
        <div className="container dash-header-inner">
          <div className="dash-user-info">
            <div className="dash-avatar">
              <i className={cfg.icon} />
            </div>
            <div>
              <h1 className="dash-name">Hello, {user.name.split(' ')[0]}!</h1>
              <span className="dash-role-badge" style={{ background: cfg.color + '18', color: cfg.color, borderColor: cfg.color + '40' }}>
                <i className={cfg.icon} /> {roleLabel}
              </span>
            </div>
          </div>
          <div className="dash-actions">
            <Link to="/" className="btn-outline btn-sm"><i className="fa-solid fa-house" /> Home</Link>
            <button onClick={handleLogout} className="btn-primary btn-sm"><i className="fa-solid fa-right-from-bracket" /> Logout</button>
          </div>
        </div>
      </div>

      <div className="container dash-body">
        {/* Welcome Card */}
        <div className="dash-welcome">
          <div className="dash-welcome-icon" style={{ background: cfg.color }}>
            <i className={cfg.icon} />
          </div>
          <div>
            <h2>Welcome to your {roleLabel} Dashboard</h2>
            <p>Email: <strong>{user.email}</strong> &nbsp;|&nbsp; Member since: <strong>{new Date(user.createdAt).toLocaleDateString()}</strong></p>
          </div>
        </div>

        {/* Quick Access Cards */}
        <h3 className="dash-section-title">Quick Access</h3>
        <div className="dash-grid">
          {cfg.items.map((item) => (
            <div key={item.label} className="dash-card">
              <div className="dash-card-icon" style={{ background: cfg.color + '15', color: cfg.color }}>
                <i className={item.icon} />
              </div>
              <div>
                <strong className="dash-card-label">{item.label}</strong>
                <p className="dash-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Admin: show user list */}
        {user.role === 'admin' && <AdminPanel />}

        {/* Customer: quick links */}
        {user.role === 'customer' && (
          <div className="dash-links">
            <h3 className="dash-section-title">Shop Now</h3>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/products"     className="btn-primary">Browse Products</Link>
              <Link to="/collections"  className="btn-outline">View Collections</Link>
              <Link to="/contact"      className="btn-outline">Contact Us</Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .dash-page { background: #f8f5f0; min-height: 80vh; padding-bottom: 60px; }
        .dash-header {
          background: linear-gradient(135deg, #1A1209 0%, #2d1f14 100%);
          padding: 32px 0;
          border-bottom: 3px solid var(--role-color, #C9A050);
        }
        .dash-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .dash-user-info { display: flex; align-items: center; gap: 18px; }
        .dash-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: grid;
          place-items: center;
          font-size: 1.5rem;
          color: #C9A050;
          border: 2px solid rgba(201,160,80,0.4);
        }
        .dash-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 6px;
        }
        .dash-role-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 700;
          border: 1.5px solid;
          letter-spacing: 0.04em;
        }
        .dash-actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .dash-body { padding-top: 40px; }
        .dash-welcome {
          background: #fff;
          border-radius: 14px;
          padding: 24px 28px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.05);
          margin-bottom: 36px;
          flex-wrap: wrap;
        }
        .dash-welcome-icon {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          font-size: 1.4rem;
          color: #fff;
          flex-shrink: 0;
        }
        .dash-welcome h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: #1A1209;
          margin-bottom: 4px;
        }
        .dash-welcome p { font-size: 0.85rem; color: #666; }
        .dash-section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          font-weight: 700;
          color: #1A1209;
          margin-bottom: 16px;
        }
        .dash-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
          margin-bottom: 40px;
        }
        .dash-card {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          gap: 16px;
          align-items: flex-start;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1.5px solid #f0ebe2;
          cursor: pointer;
          transition: box-shadow 0.15s, transform 0.15s;
        }
        .dash-card:hover { box-shadow: 0 6px 20px rgba(0,0,0,0.09); transform: translateY(-2px); }
        .dash-card-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 1.1rem;
          flex-shrink: 0;
        }
        .dash-card-label { font-weight: 700; color: #1A1209; font-size: 0.9rem; display: block; margin-bottom: 4px; }
        .dash-card-desc  { font-size: 0.78rem; color: #777; line-height: 1.4; }
        .dash-links { margin-top: 8px; }
        @media (max-width: 640px) {
          .dash-header-inner { flex-direction: column; align-items: flex-start; }
          .dash-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

/* Admin sub-component: list all users from localStorage */
function AdminPanel() {
  const users = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('rugcraft_users') || '[]') } catch { return [] }
  }, [])

  return (
    <div className="admin-panel">
      <h3 className="dash-section-title">All Registered Users ({users.length})</h3>
      <div style={{ overflowX: 'auto', borderRadius: 10, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#1A1209', color: '#C9A050' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700 }}>Name</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700 }}>Email</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700 }}>Role</th>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700 }}>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} style={{ borderBottom: '1px solid #f0ebe2', background: i % 2 ? '#fdfaf6' : '#fff' }}>
                <td style={{ padding: '11px 16px', fontWeight: 600 }}>{u.name}</td>
                <td style={{ padding: '11px 16px', color: '#555' }}>{u.email}</td>
                <td style={{ padding: '11px 16px' }}>
                  <span style={{ background: '#8B1A1A18', color: '#8B1A1A', borderRadius: 12, padding: '2px 10px', fontWeight: 600, fontSize: '0.75rem' }}>
                    {u.role.replace(/_/g, ' ')}
                  </span>
                </td>
                <td style={{ padding: '11px 16px', color: '#888', fontSize: '0.78rem' }}>
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
