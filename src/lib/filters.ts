import { plots, type Product } from '../data/products'
import { inSeason } from './basket'

export const SORTS = { plot: 'By plot', cheap: 'Lowest price first', dear: 'Highest price first', name: 'A to Z' } as const
export type Sort = keyof typeof SORTS

export interface Filters {
  q: string
  /** 0 means the whole farm. */
  plot: number
  fresh: boolean
  courier: boolean
  sort: Sort
}

export function readFilters(params: URLSearchParams): Filters {
  const plot = Number(params.get('plot'))
  const sort = params.get('sort') as Sort
  return {
    q: params.get('q')?.trim() ?? '',
    plot: plots.some((p) => p.id === plot) ? plot : 0,
    fresh: params.get('fresh') === '1',
    courier: params.get('courier') === '1',
    sort: Object.hasOwn(SORTS, sort) ? sort : 'plot',
  }
}

export function writeFilters({ q, plot, fresh, courier, sort }: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (plot) params.set('plot', String(plot))
  if (fresh) params.set('fresh', '1')
  if (courier) params.set('courier', '1')
  if (sort !== 'plot') params.set('sort', sort)
  return params
}

const text = (p: Product) => [p.name, p.bn, p.summary, p.kind, p.also ?? '', plots.find((x) => x.id === p.plot)!.name].join(' ').toLowerCase()

export function applyFilters(list: Product[], { q, plot, fresh, courier, sort }: Filters, month: number | null): Product[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const found = list.filter(
    (p) =>
      (!plot || p.plot === plot) &&
      (!fresh || inSeason(p, month)) &&
      (!courier || !p.chilled) &&
      words.every((word) => text(p).includes(word)),
  )
  if (sort === 'cheap') found.sort((a, b) => a.price - b.price)
  if (sort === 'dear') found.sort((a, b) => b.price - a.price)
  if (sort === 'name') found.sort((a, b) => a.name.localeCompare(b.name))
  return found
}
