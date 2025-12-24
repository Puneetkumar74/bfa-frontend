import React, { useEffect, useState } from 'react'
import { api } from '../api'
import dayjs from 'dayjs'

export default function Test() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [remaining, setRemaining] = useState(null)
  useEffect(() => {
    const run = async () => {
      try {
        const d = await api('/test/status')
        setStatus(d)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  const start = async () => {
    const d = await api('/test/start', { method: 'POST' })
    setStatus({ active: true, endsAt: d.test.endsAt, prompt: d.test.prompt })
  }
  useEffect(() => {
    let timer
    if (status?.active && status.endsAt) {
      const tick = () => {
        const ms = Math.max(0, dayjs(status.endsAt).diff(dayjs()))
        setRemaining(ms)
      }
      tick()
      timer = setInterval(tick, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [status])
  const fmt = (ms) => {
    const total = Math.floor(ms / 1000)
    const h = Math.floor(total / 3600).toString().padStart(2, '0')
    const m = Math.floor((total % 3600) / 60).toString().padStart(2, '0')
    const s = Math.floor(total % 60).toString().padStart(2, '0')
    return `${h}:${m}:${s}`
  }
  if (loading) return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Loading...</div>
  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">3-Hour Practice Test</h2>
      {!status?.active ? (
        <>
          <p>No active test.</p>
          <button className="mt-3 px-3 py-2 bg-blue-800 text-white rounded" onClick={start}>Start Test</button>
        </>
      ) : (
        <>
          <p className="mb-2">Timer: <span className="font-mono px-2 py-1 bg-gray-100 rounded">{fmt(remaining ?? 0)}</span></p>
          <div className="mt-3 border rounded p-4">
            <div className="font-semibold">Question</div>
            <div className="mt-1">{status.prompt || 'Loading prompt...'}</div>
          </div>
        </>
      )}
    </div>
  )
}
