import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchPost } from '../api.js'
import { marked } from 'marked'

export default function Post() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchPost(slug)
        if (!ignore) setPost(data)
      } catch (e) {
        if (!ignore) setError(e.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    load()
    return () => { ignore = true }
  }, [slug])

  if (loading) return <div className="article skeleton" />;
  if (error) return <p className="error">⚠ {error}</p>;
  if (!post) return <p className="error">Post not found.</p>;

  return (
    <article className="article">
      <nav className="breadcrumb">
        <Link to="/">← Back</Link>
      </nav>
      {post.coverImage && <img className="hero" src={post.coverImage} alt={post.title} />}
      <h1>{post.title}</h1>
      <div className="meta">
        <span>By {post.author || 'Anonymous'}</span>
        <span>•</span>
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleString()}
        </time>
      </div>
      <div className="tags">
        {(post.tags || []).map((t) => <span key={t} className="tag">#{t}</span>)}
      </div>
      <div className="content" dangerouslySetInnerHTML={{ __html: marked.parse(post.content || '') }} />
    </article>
  )
}
