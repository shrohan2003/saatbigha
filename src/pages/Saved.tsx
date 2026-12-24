import { Link } from 'react-router'
import { ProductRow } from '../components/ProductRow'
import { findProduct } from '../data/products'
import { wishlist } from '../lib/bag'
import { useHydrated } from '../lib/persisted'

export function Saved() {
  const saved = wishlist.use().map((slug) => findProduct(slug)!)
  const ready = useHydrated()
  return (
    <div className="page">
      <h1>Saved</h1>
      {!ready ? (
        <div className="loading" role="status" aria-label="Loading"><i /><i /><i /></div>
      ) : saved.length ? (
        <><h2 className="sr-only">Your list</h2><ul className="rows rows--flat">{saved.map((p) => <ProductRow key={p.slug} product={p} />)}</ul></>
      ) : (
        <div className="nothing">
          <p>Press the heart on anything that is not in season yet. It waits here, on this device, until its month comes.</p>
          <Link className="button" to="/calendar">See what comes when</Link>
        </div>
      )}
    </div>
  )
}
