import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Admin() {
  const [users, setUsers] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [msg, setMsg] = useState('')
  const [mongoUrl, setMongoUrl] = useState('')
  const [dbName, setDbName] = useState('')
  const load = async () => {
    try {
      const d = await api('/admin/users')
      setUsers(d.users)
    } catch (e) {
      setMsg(e.message)
    }
  }
  useEffect(() => { load() }, [])
  const create = async () => {
    setMsg('')
    try {
      await api('/admin/create-user', { method: 'POST', body: JSON.stringify({ username, password, role }) })
      setMsg('User created')
      setUsername('')
      setPassword('')
      setRole('student')
      load()
    } catch (e) {
      setMsg(e.message)
    }
  }
  const applyMongo = async () => {
    setMsg('')
    try {
      await api('/admin/config/mongo', { method: 'POST', body: JSON.stringify({ url: mongoUrl, dbName }) })
      setMsg('MongoDB connection updated')
    } catch (e) {
      setMsg(e.message)
    }
  }
  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Admin Panel</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">Create User</h3>
          <label className="block mb-2">Username
            <input className="w-full border rounded px-3 py-2" value={username} onChange={e => setUsername(e.target.value)} />
          </label>
          <label className="block mb-2">Password
            <input className="w-full border rounded px-3 py-2" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </label>
          <label className="block mb-4">Role
            <select className="w-full border rounded px-3 py-2" value={role} onChange={e => setRole(e.target.value)}>
              <option value="student">student</option>
              <option value="admin">admin</option>
            </select>
          </label>
          <button className="px-3 py-2 bg-blue-800 text-white rounded" onClick={create}>Create</button>
          {msg ? <p className="mt-3">{msg}</p> : null}
        </div>
        <div>
          <h3 className="font-semibold mb-2">Users</h3>
          <div className="space-y-1">
            {users.map(u => <div key={u._id} className="text-sm">{u.username} — {u.role} — {u.specialization}</div>)}
          </div>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-semibold mb-2">Backend MongoDB Config</h3>
          <label className="block mb-2">Mongo URL
            <input className="w-full border rounded px-3 py-2" value={mongoUrl} onChange={e => setMongoUrl(e.target.value)} placeholder="mongodb+srv://user:pass@cluster/db?..." />
          </label>
          <label className="block mb-4">DB Name (optional)
            <input className="w-full border rounded px-3 py-2" value={dbName} onChange={e => setDbName(e.target.value)} placeholder="aibfa" />
          </label>
          <button className="px-3 py-2 bg-gray-800 text-white rounded" onClick={applyMongo}>Apply Connection</button>
        </div>
      </div>
    </div>
  )
}
