import { useMemo } from 'react'
import { ProductRow } from '../components/ProductRow'
import { plots, products } from '../data/products'
import { applyFilters, readFilters, SORTS, writeFilters, type Sort } from '../lib/filters'
import { useToday } from '../lib/season'
import { useUrlState } from '../lib/useUrlState'

export function Shop() {
  const [filters, update] = useUrlState(readFilters, writeFilters)
  const month = useToday()?.month ?? null
  const found = useMemo(() => applyFilters(products, filters, month), [filters, month])
  const plot = plots.find((p) => p.id === filters.plot)
  const groups = filters.sort === 'plot' ? plots.map((p) => ({ plot: p, items: found.filter((x) => x.plot === p.id) })).filter((g) => g.items.length) : []
  const changed = !!(filters.q || filters.plot || filters.fresh || filters.courier)
  const clear = () => update({ q: '', plot: 0, fresh: false, courier: false })

  return (
    <div className="shop">
      <header className="shop__head">
        <h1>{filters.q ? `“${filters.q}”` : plot ? plot.name : 'Everything we grow'}</h1>
        <p role="status">{found.length} {found.length === 1 ? 'thing' : 'things'}{changed && <button type="button" className="link" onClick={clear}>Clear all</button>}</p>
      </header>

      <form className="filters" onSubmit={(event) => event.preventDefault()}>
        <div className="filters__plots" role="group" aria-label="Plot">
          <button type="button" aria-pressed={!filters.plot} onClick={() => update({ plot: 0 })}>Whole farm</button>
          {plots.map((p) => (
            <button key={p.id} type="button" className={`tone-${p.id}`} aria-pressed={filters.plot === p.id} onClick={() => update({ plot: filters.plot === p.id ? 0 : p.id })}>{p.name}</button>
          ))}
        </div>
        <label className="check"><input type="checkbox" checked={filters.fresh} onChange={(e) => update({ fresh: e.target.checked })} />Ready this month</label>
        <label className="check"><input type="checkbox" checked={filters.courier} onChange={(e) => update({ courier: e.target.checked })} />Can go outside Dhaka</label>
        <label className="filters__sort">Sort
          <select value={filters.sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
            {Object.entries(SORTS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </form>

      {!found.length && (
        <div className="nothing">
          <p>Nothing on the farm matches that.{filters.fresh && ' It may be out of season, so try it without “Ready this month”.'}</p>
          <button type="button" className="button" onClick={clear}>Show everything</button>
        </div>
      )}
      {filters.sort === 'plot'
        ? groups.map(({ plot: p, items }) => (
            <section key={p.id} className="group" aria-label={p.name}>
              <div className={`group__head plot--${p.id}`}>
                <h2><span lang="bn">{p.bn}</span>{p.name}</h2>
                <p>{p.text}</p>
              </div>
              <ul className="rows">{items.map((x) => <ProductRow key={x.slug} product={x} />)}</ul>
            </section>
          ))
        : <ul className="rows rows--flat">{found.map((x) => <ProductRow key={x.slug} product={x} />)}</ul>}
    </div>
  )
}
