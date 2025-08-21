import React, { useState } from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Post from './pages/Post.jsx'

export default function App() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const onSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams(location.search)
    query ? params.set('search', query) : params.delete('search')
    navigate(`/?${params.toString()}`)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <Link to="/"><span>Trendora Blogs</span></Link>
        </div>
        <form className="search" onSubmit={onSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search posts"
          />
          <button type="submit">Search</button>
        </form>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:slug" element={<Post />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>Built with ❤️ MERN Stack</p>
        <a href="https://github.com/" target="_blank" rel="noreferrer">pinterest</a>
      </footer>
    </div>
  )
}
