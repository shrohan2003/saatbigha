import { findProduct, products, type Kind, type Product } from '../data/products'
import type { BagLine } from './bag'
import { clampAmount } from './amount'

/** What one person eats in a week, and how many different things that is made of. */
const NEEDS: { kind: Kind; label: string; amount: number; different: number }[] = [
  { kind: 'rice', label: 'Rice', amount: 1400, different: 1 },
  { kind: 'dal', label: 'Dal', amount: 300, different: 1 },
  { kind: 'vegetable', label: 'Vegetables', amount: 2000, different: 4 },
  { kind: 'fruit', label: 'Fruit', amount: 1000, different: 2 },
  { kind: 'egg', label: 'Eggs', amount: 4, different: 1 },
  { kind: 'fish', label: 'Fish', amount: 400, different: 1 },
  { kind: 'meat', label: 'Meat', amount: 300, different: 1 },
  { kind: 'milk', label: 'Milk', amount: 1000, different: 1 },
]
export const BASKET_KINDS = NEEDS.map(({ kind, label }) => ({ kind, label }))
export const PEOPLE = { min: 1, max: 8 } as const
/** Without fish, meat or eggs, the week needs more dal. */
const EXTRA_DAL = 150

export interface BasketPlan {
  people: number
  /** Kinds of food to leave out. */
  skip: Kind[]
  /** Products the visitor swapped away. */
  without: string[]
}

export const inSeason = (product: Product, month: number | null) => month === null || !product.months || product.months.includes(month)
export const canBuy = (product: Product, month: number | null) => product.stock >= product.step && inSeason(product, month)

/** Things only this month has come before things that are there all year. */
const freshness = (p: Product) => p.months?.length ?? 12

export function candidates(kind: Kind, month: number, without: string[] = []) {
  return products
    .filter((p) => p.kind === kind && canBuy(p, month) && !without.includes(p.slug))
    .sort((a, b) => freshness(a) - freshness(b))
}

export function fillBasket({ people, skip, without }: BasketPlan, month: number): BagLine[] {
  const missingProtein = (['egg', 'fish', 'meat'] as Kind[]).filter((kind) => skip.includes(kind)).length
  return NEEDS.filter(({ kind }) => !skip.includes(kind)).flatMap(({ kind, amount, different }) => {
    const chosen = candidates(kind, month, without).slice(0, different)
    const perPerson = amount + (kind === 'dal' ? missingProtein * EXTRA_DAL : 0)
    return chosen.map((product) => {
      const share = (perPerson * people) / chosen.length / (product.pieceGrams ?? 1)
      return { slug: product.slug, prep: product.preps?.[0]?.id, amount: clampAmount(product, Math.ceil(share / product.step) * product.step) }
    })
  })
}

export function readPlan(params: URLSearchParams): BasketPlan {
  const list = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? []
  const people = Math.round(Number(params.get('people')))
  return {
    people: people >= PEOPLE.min && people <= PEOPLE.max ? people : 4,
    skip: BASKET_KINDS.map((k) => k.kind).filter((kind) => list('skip').includes(kind)),
    without: list('without').filter((slug) => !!findProduct(slug)),
  }
}

export function writePlan({ people, skip, without }: BasketPlan): URLSearchParams {
  const params = new URLSearchParams({ people: String(people) })
  if (skip.length) params.set('skip', skip.join(','))
  if (without.length) params.set('without', without.join(','))
  return params
}
