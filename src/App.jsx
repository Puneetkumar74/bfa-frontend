import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { user as currentUser, logout } from './api'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Drawing from './pages/Drawing.jsx'
import Interview from './pages/Interview.jsx'
import Test from './pages/Test.jsx'
import Analytics from './pages/Analytics.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  const [u, setU] = useState(currentUser)
  const nav = useNavigate()
  useEffect(() => {
    setU(currentUser)
  }, [])
  return (
    <div className="min-h-screen">
      <header className="bg-blue-800 text-white px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">BFA Practice For Shipra</h1>
        {u && u.id ? (
          <nav className="flex items-center gap-2">
            <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/dashboard">Dashboard</Link>
            <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/drawing">Drawing</Link>
            <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/interview">Interview</Link>
            <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/test">Practice Test</Link>
            <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/analytics">Analytics</Link>
            {u.role === 'admin' ? <Link className="px-3 py-1 bg-white text-blue-800 rounded" to="/admin">Admin</Link> : null}
            <button className="px-3 py-1 bg-white text-blue-800 rounded" onClick={() => { logout(); setU(null); nav('/'); }}>Logout</button>
          </nav>
        ) : null}
      </header>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Login onLogin={() => { setU(currentUser); nav('/dashboard') }} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/drawing" element={<Drawing />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/test" element={<Test />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  )
}
