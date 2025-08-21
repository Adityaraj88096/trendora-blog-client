import React from 'react'
import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article className="card">
      {post.coverImage && (
        <Link to={`/post/${post.slug}`} className="thumb">
          <img src={post.coverImage} alt={post.title} loading="lazy" />
        </Link>
      )}
      <div className="card-body">
        <div className="tags">
          {(post.tags || []).map((t) => (
            <span key={t} className="tag">#{t}</span>
          ))}
        </div>
        <h3 className="title">
          <Link to={`/post/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="summary">{post.summary}</p>
        <div className="meta">
          <span>By {post.author || 'Anonymous'}</span>
          <span>•</span>
          <time dateTime={post.createdAt}>
            {new Date(post.createdAt).toLocaleDateString()}
          </time>
        </div>
      </div>
    </article>
  )
}
