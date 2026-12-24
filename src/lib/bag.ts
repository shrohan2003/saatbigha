import { findProduct, type Product } from '../data/products'
import { clampAmount, costOf } from './amount'
import { createPersisted } from './persisted'

export interface BagLine {
  slug: string
  /** How it is prepared, for products that offer a choice. */
  prep?: string
  /** Grams, millilitres or pieces. */
  amount: number
}
type Item = Omit<BagLine, 'amount'>

export const DELIVERY = {
  dhaka: { label: 'Dhaka', price: 80, freeFrom: 2000, time: 'Tomorrow, 7 to 11 in the morning' },
  outside: { label: 'Outside Dhaka', price: 150, freeFrom: 4000, time: '2 to 4 days by courier' },
} as const
export type Zone = keyof typeof DELIVERY

/** How often the bag comes. A weekly order is easier to plan for, so it costs less. */
export const OFTEN = {
  once: { label: 'Just once', off: 0 },
  weekly: { label: 'Every Friday', off: 0.05 },
  fortnightly: { label: 'Every second Friday', off: 0.03 },
} as const
export type Often = keyof typeof OFTEN

const same = (a: Item, b: Item) => a.slug === b.slug && a.prep === b.prep

/** Falls back to the first choice when `prep` is missing or unknown. */
export const prepOf = (product: Product, prep?: string) => product.preps?.find((p) => p.id === prep) ?? product.preps?.[0]

export function addLine(lines: BagLine[], line: BagLine): BagLine[] {
  const product = findProduct(line.slug)
  if (!product || product.stock < product.step || !(line.amount > 0)) return lines
  const item = { slug: line.slug, prep: prepOf(product, line.prep)?.id }
  const existing = lines.find((l) => same(l, item))
  const amount = clampAmount(product, line.amount + (existing?.amount ?? 0))
  if (!existing) return [...lines, { ...item, amount }]
  return lines.map((l) => (l === existing ? { ...l, amount } : l))
}

export function setAmount(lines: BagLine[], item: Item, amount: number): BagLine[] {
  const product = findProduct(item.slug)
  if (!product || amount < product.step) return lines.filter((l) => !same(l, item))
  return lines.map((l) => (same(l, item) ? { ...l, amount: clampAmount(product, amount) } : l))
}

export const lineCost = (line: BagLine) => costOf(findProduct(line.slug)!, line.prep, line.amount)
/** Fish, meat, milk and mushrooms do not survive a courier van. */
export const cannotTravel = (lines: BagLine[]) => lines.map((l) => findProduct(l.slug)!).filter((p) => p.chilled)

export function totals(lines: BagLine[], zone: Zone = 'dhaka', often: Often = 'once') {
  const subtotal = lines.reduce((sum, l) => sum + lineCost(l), 0)
  const discount = Math.round(subtotal * OFTEN[often].off)
  const { price, freeFrom } = DELIVERY[zone]
  const delivery = !lines.length || subtotal >= freeFrom ? 0 : price
  return { subtotal, discount, delivery, total: subtotal - discount + delivery, untilFree: Math.max(0, freeFrom - subtotal) }
}

/** Drops anything that no longer exists or sold out, and corrects amounts. */
export function parseBag(saved: unknown): BagLine[] {
  if (!Array.isArray(saved)) return []
  return saved.reduce<BagLine[]>((lines, raw) => {
    const { slug, prep, amount } = (raw ?? {}) as Partial<BagLine>
    return typeof slug === 'string' && Number.isFinite(amount) ? addLine(lines, { slug, prep, amount: amount! }) : lines
  }, [])
}

const parseSaved = (saved: unknown): string[] =>
  Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string' && !!findProduct(s)) : []

export const bag = createPersisted<BagLine[]>('saatbigha.bag', [], parseBag)
export const often = createPersisted<Often>('saatbigha.often', 'once', (saved) => (Object.hasOwn(OFTEN, String(saved)) ? (saved as Often) : 'once'))
export const wishlist = createPersisted<string[]>('saatbigha.wishlist', [], parseSaved)

export function toggleWish(slug: string) {
  const saved = wishlist.get()
  wishlist.set(saved.includes(slug) ? saved.filter((s) => s !== slug) : [slug, ...saved])
}
