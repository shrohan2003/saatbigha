import type { Product, Unit } from '../data/products'

/** Amounts are whole numbers: grams, millilitres or pieces. */
export function formatAmount(unit: Unit, amount: number): string {
  if (unit === 'piece') return `${amount} ${amount === 1 ? 'piece' : 'pieces'}`
  const [small, big] = unit === 'kg' ? ['g', 'kg'] : ['ml', amount > 1000 ? 'litres' : 'litre']
  return amount < 1000 ? `${amount} ${small}` : `${amount / 1000} ${big}`
}

/** What `amount` costs. Prices are per kilogram, litre or piece. */
export function costOf(product: Product, prep: string | undefined, amount: number): number {
  const extra = product.preps?.find((p) => p.id === prep)?.extra ?? 0
  return Math.round(((product.price + extra) * amount) / (product.unit === 'piece' ? 1 : 1000))
}

/** Keeps an amount on the product's steps and inside its limits. */
export function clampAmount(product: Product, amount: number): number {
  const top = Math.floor(product.stock / product.step) * product.step
  const stepped = Math.round(amount / product.step) * product.step
  return Math.max(Math.min(stepped, top, product.step * 40), Math.min(product.step, top))
}

const WEIGHTS = [5000, 2000, 1000, 500, 200, 100, 50] as const
/** The fewest iron weights that balance `grams`, heaviest first. */
export function weightsFor(grams: number): number[] {
  const picked: number[] = []
  let left = grams
  for (const weight of WEIGHTS) {
    while (left >= weight) {
      picked.push(weight)
      left -= weight
    }
  }
  return picked
}
