import React, { createContext, useContext, useState, useEffect } from 'react'

const USERS_KEY   = 'rugcraft_users'
const SESSION_KEY = 'rugcraft_session'

const ROLES = [
  { value: 'admin',             label: 'Admin' },
  { value: 'factory_manager',   label: 'Factory Manager' },
  { value: 'worker',            label: 'Worker' },
  { value: 'order_manager',     label: 'Order Manager' },
  { value: 'inventory_manager', label: 'Inventory Manager' },
  { value: 'designer',          label: 'Designer' },
  { value: 'customer',          label: 'Customer' },
]

const DEFAULT_USERS = [
  { id: '1', name: 'Admin User',          email: 'admin@rugcraft.com',     password: 'Admin@123',    role: 'admin',             createdAt: new Date().toISOString() },
  { id: '2', name: 'Factory Manager',     email: 'factory@rugcraft.com',   password: 'Factory@123',  role: 'factory_manager',   createdAt: new Date().toISOString() },
  { id: '3', name: 'Demo Customer',       email: 'customer@rugcraft.com',  password: 'Customer@123', role: 'customer',          createdAt: new Date().toISOString() },
]

function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY)
    if (stored) return JSON.parse(stored)
  } catch { /* ignore */ }
  localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS))
  return DEFAULT_USERS
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function getSession() {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    if (stored) return JSON.parse(stored)
  } catch { /* ignore */ }
  return null
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession)

  /* keep session in sync */
  const persistSession = (u) => {
    setUser(u)
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u))
    else    localStorage.removeItem(SESSION_KEY)
  }

  /* Login */
  const login = (email, password) => {
    const users = getUsers()
    const match = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!match) return { ok: false, message: 'Invalid email or password.' }
    const { password: _p, ...safeUser } = match
    persistSession(safeUser)
    return { ok: true, user: safeUser }
  }

  /* Register */
  const register = (name, email, password, role) => {
    const users = getUsers()
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'An account with this email already exists.' }
    }
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role,
      createdAt: new Date().toISOString(),
    }
    saveUsers([...users, newUser])
    const { password: _p, ...safeUser } = newUser
    persistSession(safeUser)
    return { ok: true, user: safeUser }
  }

  /* Logout */
  const logout = () => persistSession(null)

  return (
    <AuthContext.Provider value={{ user, login, register, logout, ROLES }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
