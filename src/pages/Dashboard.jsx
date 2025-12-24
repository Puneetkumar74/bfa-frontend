import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Dashboard() {
  const [status, setStatus] = useState(null)
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  useEffect(() => {
    const run = async () => {
      try {
        const h = await api('/health')
        setHealth(h)
        const today = await api('/tasks/today')
        const s = await api('/tasks/status')
        let me = null
        try {
          me = await api('/auth/me')
        } catch {}
        setStatus({ today, s, me })
      } catch (e) {
        setErr(e.message || 'Failed to load dashboard')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  if (loading) return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Loading...</div>
  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Daily Overview</h2>
      {status?.me ? <p className="mb-2">Logged in as: <span className="font-semibold">{status.me.user.username}</span> ({status.me.user.role})</p> : null}
      {err ? <p className="mb-2 text-red-700">{err}</p> : null}
      {status?.today ? (
        <>
          <p>Date: {status.today.date}</p>
          <p>Stage: {status.today.stage}</p>
          <p>Tasks today: {status.today.tasks.length}</p>
        </>
      ) : <p>Could not load today’s tasks.</p>}
      <h3 className="mt-4 font-semibold">Last 7 days</h3>
      <div className="mt-2 space-y-1">
        {status?.s?.days ? status.s.days.map(d => (
          <div key={d.date} className="text-sm">{d.date} — {d.submitted}/{d.total} submitted</div>
        )) : <div className="text-sm text-gray-600">No data</div>}
      </div>
    </div>
  )
}
