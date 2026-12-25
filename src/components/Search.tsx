import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { products } from '../data/products'
import { applyFilters, readFilters } from '../lib/filters'
import { taka } from '../lib/money'
import { seasonNote, useToday } from '../lib/season'
import { asset } from '../lib/asset'

/** Shows matches while typing. Enter opens the full list. */
export function Search({ onDone }: { onDone: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const month = useToday()?.month ?? null
  const word = q.trim()
  const found = word ? applyFilters(products, readFilters(new URLSearchParams({ q: word })), month) : []

  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        navigate(word ? `/shop?q=${encodeURIComponent(word)}` : '/shop')
        onDone()
      }}
    >
      <label htmlFor="site-search">What are you cooking?</label>
      <input id="site-search" type="search" value={q} placeholder="rice, dal, মাছ" autoComplete="off" autoFocus onChange={(e) => setQ(e.target.value)} />
      <p role="status">{!word ? 'Search in English or Bangla.' : found.length ? `${found.length} found` : `Nothing called “${word}” grows here. Try “fish” or “rice”.`}</p>
      <ul>
        {found.slice(0, 5).map((p) => (
          <li key={p.slug}>
            <Link to={`/products/${p.slug}`} onClick={onDone}>
              <img src={asset(`/photos/${p.photos[0]}-420.avif`)} alt="" width={56} height={56} />
              <span><strong>{p.name}</strong>{seasonNote(p, month)}</span>
              <b>{taka(p.price)}</b>
            </Link>
          </li>
        ))}
      </ul>
      {found.length > 5 && <button type="submit" className="link">See all {found.length}</button>}
    </form>
  )
}
