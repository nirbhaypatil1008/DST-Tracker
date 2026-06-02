import React, { useEffect, useState } from 'react'

type Problem = {
  id: number
  title: string
  difficulty: string
  category_name?: string
  description?: string
}

export default function Problems() {
  const [problems, setProblems] = useState<Problem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/problems')
        if (!res.ok) throw new Error(`API error: ${res.status}`)
        const data = await res.json()
        setProblems(data)
      } catch (err: any) {
        setError(err.message || 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div style={{ padding: 20 }}>Loading problems...</div>
  if (error) return <div style={{ padding: 20, color: 'red' }}>Error: {error}</div>

  return (
    <div style={{ padding: 20 }}>
      <h2>Problems</h2>
      {problems.length === 0 && <p>No problems yet.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {problems.map(p => (
          <li key={p.id} style={{ padding: 12, borderBottom: '1px solid #eee' }}>
            <strong>{p.title}</strong> <em style={{ marginLeft: 8 }}>{p.difficulty}</em>
            <div style={{ color: '#666' }}>{p.category_name}</div>
            {p.description && <p>{p.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
