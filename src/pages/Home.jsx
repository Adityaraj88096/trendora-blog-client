import React, { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { fetchPosts } from '../api.js'
import PostCard from '../components/PostCard.jsx'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const [data, setData] = useState({ items: [], total: 0, page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const params = useMemo(() => new URLSearchParams(location.search), [location.search])

  const page = parseInt(params.get('page') || '1', 10)
  const search = params.get('search') || ''
  const tag = params.get('tag') || ''

  useEffect(() => {
    let ignore = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetchPosts({ page, limit: 9, search, tag })
        if (!ignore) setData(res)
      } catch (e) {
        if (!ignore) setError(e.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    load()
    return () => { ignore = true }
  }, [page, search, tag])

  const goPage = (p) => {
    const p2 = new URLSearchParams(location.search)
    p2.set('page', p.toString())
    navigate(`/?${p2.toString()}`)
  }

  return (
    <div className="grid-wrap">
      {tag || search ? (
        <div className="filter-chip">
          {tag && <span>Tag: <b>#{tag}</b></span>}
          {search && <span>Search: <b>{search}</b></span>}
        </div>
      ) : null}

      {loading && <div className="skeleton-list" aria-busy="true" aria-live="polite">
        {Array.from({ length: 9 }).map((_, i) => <div key={i} className="card skeleton" />)}
      </div>}

      {error && <p className="error">⚠ {error}</p>}

      {!loading && !error && (
        <>
          <div className="grid">
            {data.items.map((post) => <PostCard key={post._id} post={post} />)}
          </div>

          <div className="pagination">
            <button disabled={data.page <= 1} onClick={() => goPage(data.page - 1)}>Prev</button>
            <span>Page {data.page} / {data.totalPages}</span>
            <button disabled={data.page >= data.totalPages} onClick={() => goPage(data.page + 1)}>Next</button>
          </div>
        </>
      )}
    </div>
  )
}
