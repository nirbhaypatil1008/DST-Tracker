import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    { title: 'Learn Concepts', description: 'Study DSA topics from beginner to advanced with guided explanations.' },
    { title: 'Track Progress', description: 'Keep a record of solved problems and see your growth over time.' },
    { title: 'Get AI Hints', description: 'Receive helpful hints that keep you learning without spoiling the answer.' },
  ]

  return (
    <div className="page-home">
      <header className="hero">
        <div>
          <p style={{ margin: 0, fontWeight: 700, color: '#2563eb', letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.85rem' }}>
            DSA mentor for your study plan
          </p>
          <h1 className="hero-title">Practice, learn, and track your DSA journey in one place.</h1>
          <p className="hero-copy">
            DSA Mentor AI helps you follow a smarter learning path with problems, progress tracking, and guided hints so you build confidence for interviews.
          </p>
        </div>
        <div className="cta-group">
          <Link className="cta-btn" to="/problems">
            Browse problems
          </Link>
        </div>
      </header>

      <section className="feature-grid">
        {features.map(feature => (
          <article key={feature.title} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
