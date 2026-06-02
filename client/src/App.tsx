import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Problems from './pages/Problems'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 12, borderBottom: '1px solid #eee', background: '#f8fafc' }}>
        <Link to="/" style={{ marginRight: 18, fontWeight: 600, color: '#111' }}>Home</Link>
        <Link to="/problems" style={{ marginRight: 18, color: '#111' }}>Problems</Link>
        <Link to="/login" style={{ marginRight: 18, color: '#111' }}>Login</Link>
        <Link to="/register" style={{ color: '#111' }}>Register</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/problems" element={<Problems />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}
