import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Analytics() {
  const [today, setToday] = useState(null)
  const [range, setRange] = useState(null)
  const [loading, setLoading] = useState(true)
  const maxScore = 10
  useEffect(() => {
    const run = async () => {
      try {
        const t = await api('/analytics/today')
        const r = await api('/analytics/range')
        setToday(t)
        setRange(r)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  if (loading) return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Loading...</div>
  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded shadow p-4">
          <div className="text-sm text-gray-600">Drawings Uploaded</div>
          <div className="text-2xl font-semibold">{today.metrics.drawingsUploaded}</div>
        </div>
        <div className="bg-white rounded shadow p-4">
          <div className="text-sm text-gray-600">Interview Answers</div>
          <div className="text-2xl font-semibold">{today.metrics.interviewAnswers}</div>
        </div>
        <div className="bg-white rounded shadow p-4">
          <div className="text-sm text-gray-600">Streak Days</div>
          <div className="text-2xl font-semibold">{today.metrics.streakDays}</div>
        </div>
      </div>
      <div className="mt-6 bg-white rounded shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Today’s Scores</h3>
        <ScoreBar label="Observation" value={today.metrics.avgObservation} max={maxScore} />
        <ScoreBar label="Proportion" value={today.metrics.avgProportion} max={maxScore} />
        <ScoreBar label="Composition" value={today.metrics.avgComposition} max={maxScore} />
        <ScoreBar label="Light/Shadow" value={today.metrics.avgLightShadow} max={maxScore} />
        <div className="mt-4 text-sm text-gray-700">Notes: {today.metrics.notes}</div>
      </div>
      <div className="mt-6 bg-white rounded shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Last 7 Days</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {range.days.slice(-7).map(d => (
            <div key={d.date} className="border rounded p-3">
              <div className="text-sm text-gray-600">{d.date}</div>
              <div className="mt-2 flex items-center gap-2">
                <Badge ok={d.metrics.drawingsUploaded >= 2}>Drawing</Badge>
                <Badge ok={d.metrics.interviewAnswers >= 5}>Interview</Badge>
                <Badge ok={d.metrics.streakDays > 0}>Streak</Badge>
              </div>
              <div className="mt-2">
                <ScoreMini label="Obs" value={d.metrics.avgObservation} />
                <ScoreMini label="Prop" value={d.metrics.avgProportion} />
                <ScoreMini label="Comp" value={d.metrics.avgComposition} />
                <ScoreMini label="Light" value={d.metrics.avgLightShadow} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ScoreBar({ label, value, max }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span>{value?.toFixed ? value.toFixed(1) : value}/{max}</span>
      </div>
      <div className="h-2 bg-gray-200 rounded">
        <div className="h-2 bg-blue-600 rounded" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Badge({ children, ok }) {
  return (
    <span className={`px-2 py-1 text-xs rounded ${ok ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{children}</span>
  )
}

function ScoreMini({ label, value }) {
  return (
    <div className="flex items-center gap-2 text-xs mt-1">
      <span className="text-gray-600">{label}</span>
      <span className="font-mono">{value?.toFixed ? value.toFixed(1) : value}</span>
    </div>
  )
}
