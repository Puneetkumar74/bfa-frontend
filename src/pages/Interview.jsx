import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Interview() {
  const [items, setItems] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const run = async () => {
      try {
        const d = await api('/interview/today')
        setItems(d.questions)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  if (loading) return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Loading...</div>
  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Today's Interview Practice (5 Q)</h2>
      <div className="space-y-4">
        {items.map(q => <InterviewItem key={q._id} q={q} />)}
      </div>
    </div>
  )
}

function InterviewItem({ q }) {
  const [sug, setSug] = useState(q.aiSuggestion || '')
  const [ans, setAns] = useState(q.userAnswer || '')
  const [rev, setRev] = useState(q.aiFeedback ? JSON.stringify(q.aiFeedback) : '')
  const [msg, setMsg] = useState('')
  const suggest = async () => {
    setMsg('')
    try {
      const d = await api(`/interview/${q._id}/suggest`, { method: 'POST' })
      setSug(d.suggestion)
    } catch (e) {
      setMsg(e.message)
    }
  }
  const submit = async () => {
    setMsg('')
    if (!ans.trim()) {
      setMsg('Write your answer first.')
      return
    }
    setRev('Reviewing...')
    try {
      const d = await api(`/interview/${q._id}/answer`, { method: 'POST', body: JSON.stringify({ answer: ans }) })
      setRev(JSON.stringify(d.feedback))
    } catch (e) {
      setMsg(e.message)
    }
  }
  return (
    <div className="border rounded p-4">
      <div className="font-medium">Q: {q.question}</div>
      <div className="mt-2">
        <button className="px-3 py-2 bg-gray-800 text-white rounded" onClick={suggest}>Suggest AI Answer</button>
      </div>
      <div className="mt-2 bg-green-50 rounded p-2">{sug}</div>
      <label className="block mt-3">Your Answer
        <textarea className="w-full border rounded px-3 py-2 mt-1" rows="4" value={ans} onChange={e => setAns(e.target.value)} />
      </label>
      <button className="mt-2 px-3 py-2 bg-blue-800 text-white rounded" onClick={submit}>Submit for Feedback</button>
      <div className="mt-2 bg-green-50 rounded p-2">{rev}</div>
      {msg ? <div className="mt-2 text-red-700">{msg}</div> : null}
    </div>
  )
}
