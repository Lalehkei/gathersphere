import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

// Simulated auth — no real login flow, just a fixed demo user
// matching the userId used across the json-server db.
const DEMO_USER = {
  id: 'user1',
  name: 'John Doe',
  email: 'john@example.com',
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(DEMO_USER)

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  return (
    <AuthContext.Provider value={{ user, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
