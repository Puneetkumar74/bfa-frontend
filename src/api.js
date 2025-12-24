const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

let token = localStorage.getItem('token') || null
let user = token ? JSON.parse(localStorage.getItem('user') || '{}') : null

function setAuth(newToken, newUser) {
  token = newToken
  user = newUser
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

async function api(path, options = {}) {
  const headers = options.headers || {}
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(`${base}${path}`, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'request_failed')
  return data
}

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  token = null
  user = null
}

export { api, setAuth, token, user, logout }
