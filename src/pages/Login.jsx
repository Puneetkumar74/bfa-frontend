import React, { useState } from 'react'
import { api, setAuth } from '../api'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('student')
  const submit = async () => {
    setMsg('')
    try {
      if (mode === 'register') {
        await api('/auth/register', { method: 'POST', body: JSON.stringify({ username, password, role }) })
        const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) })
        setAuth(data.token, data.user)
        onLogin()
      } else {
        const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) })
        setAuth(data.token, data.user)
        onLogin()
      }
    } catch (e) {
      setMsg(e.message)
    }
  }
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
      <div className="flex gap-2 mb-4">
        <button className={`px-3 py-2 rounded ${mode==='login'?'bg-blue-800 text-white':'bg-gray-200'}`} onClick={()=>setMode('login')}>Login</button>
        <button className={`px-3 py-2 rounded ${mode==='register'?'bg-blue-800 text-white':'bg-gray-200'}`} onClick={()=>setMode('register')}>Create Account</button>
      </div>
      <h2 className="text-xl font-semibold mb-4">{mode==='login'?'Login':'Create Account'}</h2>
      <label className="block mb-2">Username
        <input className="w-full border rounded px-3 py-2" value={username} onChange={e => setUsername(e.target.value)} />
      </label>
      <label className="block mb-4">Password
        <input className="w-full border rounded px-3 py-2" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      </label>
      {mode==='register' ? (
        <label className="block mb-4">Role
          <select className="w-full border rounded px-3 py-2" value={role} onChange={e => setRole(e.target.value)}>
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
        </label>
      ) : null}
      <button className="px-4 py-2 bg-blue-800 text-white rounded" onClick={submit}>{mode==='login'?'Login':'Create & Login'}</button>
      {msg ? <p className="mt-3 text-red-700">{msg}</p> : null}
    </div>
  )
}
