import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ padding: 24, maxWidth: 980, margin: '0 auto' }}>
      <header style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: '2.75rem', margin: 0 }}>DSA Mentor AI</h1>
        <p style={{ fontSize: '1.1rem', color: '#555', marginTop: 12, lineHeight: 1.6 }}>
          Build your DSA journey with guided roadmaps, problem tracking, and AI-powered hints.
        </p>
        <Link
          to="/problems"
          style={{
            display: 'inline-block',
            marginTop: 20,
            padding: '12px 24px',
            backgroundColor: '#2563eb',
            color: '#fff',
            borderRadius: 8,
            textDecoration: 'none',
          }}
        >
          Browse problems
        </Link>
      </header>

      <section style={{ display: 'grid', gap: 20 }}>
        {[
          { title: 'Learn Concepts', description: 'Study DSA topics from beginner to advanced.' },
          { title: 'Track Progress', description: 'Mark problems solved and follow your streak.' },
          { title: 'Get AI Hints', description: 'Receive step-by-step help when you get stuck.' },
        ].map((feature) => (
          <div
            key={feature.title}
            style={{ padding: 20, border: '1px solid #e5e7eb', borderRadius: 12, background: '#fff' }}
          >
            <h2 style={{ margin: '0 0 10px 0' }}>{feature.title}</h2>
            <p style={{ margin: 0, color: '#555' }}>{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
