import { API_BASE } from './config'

export const fetchUser = async (userId = 'user1') => {
  const res = await fetch(`${API_BASE}/users/${userId}`)
  if (!res.ok) throw new Error('Failed to fetch user')
  return res.json()
}

export const updateUser = async (userId, updates) => {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  if (!res.ok) throw new Error('Failed to update user')
  return res.json()
}
