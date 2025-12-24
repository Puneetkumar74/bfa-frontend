import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Drawing() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const run = async () => {
      try {
        const d = await api('/tasks/today')
        setData(d)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  if (loading) return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Loading...</div>
  if (data.stage !== 'drawing') return <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">Today is Interview stage. Drawing tasks resume before the cutoff.</div>
  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Today's Drawing Tasks</h2>
      <div className="space-y-4">
        {data.tasks.filter(t => t.type === 'drawing').map(t => (
          <TaskItem key={t._id} t={t} />
        ))}
      </div>
    </div>
  )
}

function TaskItem({ t }) {
  const [file, setFile] = useState(null)
  const [fb, setFb] = useState(null)
  const [msg, setMsg] = useState('')
  const remove = async () => {
    setMsg('')
    try {
      await api(`/submissions/${t._id}`, { method: 'DELETE' })
      setFb(null)
      setFile(null)
      setMsg('Deleted. You can upload again.')
    } catch (e) {
      setMsg(e.message)
    }
  }
  const upload = async () => {
    setMsg('')
    if (!file) {
      setMsg('Select an image file first.')
      return
    }
    const fd = new FormData()
    fd.append('image', file)
    fd.append('taskId', t._id)
    try {
      const data = await api('/submissions/upload', { method: 'POST', body: fd })
      setFb(data)
    } catch (e) {
      setMsg(e.message)
    }
  }
  return (
    <div className="border rounded p-4">
      <div className="font-medium">Prompt: {t.prompt}</div>
      <div className="flex items-center gap-2 mt-2">
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} className="flex-1" />
        <button className="px-3 py-2 bg-blue-800 text-white rounded" onClick={upload}>Upload</button>
        <button className="px-3 py-2 bg-red-700 text-white rounded" onClick={remove}>Delete</button>
      </div>
      {msg ? <div className="mt-2 text-red-700">{msg}</div> : null}
      {fb ? (
        <div className="mt-3 bg-green-50 rounded p-3">
          <div className="font-semibold">AI Feedback</div>
          <div>Observation: {fb.feedback.observation}</div>
          <div>Proportion: {fb.feedback.proportion}</div>
          <div>Composition: {fb.feedback.composition}</div>
          <div>Light/Shadow: {fb.feedback.lightShadow}</div>
          <div>Handmade likelihood: {(fb.feedback.handmadeLikelihood * 100).toFixed(0)}%</div>
          <div>Comments: {Array.isArray(fb.feedback.comments) ? fb.feedback.comments.join(' | ') : fb.feedback.comments}</div>
          <img src={fb.imageUrl} alt="upload" className="mt-2 max-w-xs rounded" />
        </div>
      ) : null}
    </div>
  )
}
