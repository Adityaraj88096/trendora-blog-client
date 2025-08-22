// const API_BASE = import.meta.env.VITE_API_BASE || 'https://trendora-blog.onrender.com/'
const API_BASE = 'https://site--trandora-blog-api--vnnrf8d6g8kf.code.run/api'

export async function fetchPosts({ page = 1, limit = 9, search = '', tag = '' } = {}) {
  console.log("API", API_BASE);
  const params = new URLSearchParams({ page, limit })
  if (search) params.append('search', search)
  if (tag) params.append('tag', tag)
  const res = await fetch(`${API_BASE}/posts?${params.toString()}`)
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function fetchPost(slug) {
  const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(slug)}`)
  if (!res.ok) throw new Error('Post not found')
  return res.json()
}
