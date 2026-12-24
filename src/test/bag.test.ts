import { describe, expect, it } from 'vitest'
import { findProduct, products } from '../data/products'
import { clampAmount, costOf, formatAmount, weightsFor } from '../lib/amount'
import { addLine, cannotTravel, parseBag, setAmount, totals } from '../lib/bag'

const rice = { slug: 'nazirshail-rice', amount: 5000 }

describe('weights and prices', () => {
  it('charges by weight, with the extra for cutting', () => {
    expect(costOf(findProduct('red-lentils')!, undefined, 1500)).toBe(218)
    expect(costOf(findProduct('rui')!, 'cut', 2000)).toBe(840)
    expect(costOf(findProduct('hen-eggs')!, undefined, 12)).toBe(168)
  })
  it('keeps amounts on the steps and inside the stock', () => {
    const ghee = findProduct('ghee')!
    expect(clampAmount(ghee, 300)).toBe(250)
    expect(clampAmount(ghee, 9000)).toBe(1250)
    expect(clampAmount(ghee, 0)).toBe(250)
  })
  it('balances the scale exactly', () => {
    expect(weightsFor(3750)).toEqual([2000, 1000, 500, 200, 50])
    for (const p of products.filter((x) => x.unit !== 'piece')) {
      expect(weightsFor(p.step * 7).reduce((a, b) => a + b, 0)).toBe(p.step * 7)
    }
  })
  it('writes amounts the way people say them', () => {
    expect(formatAmount('kg', 750)).toBe('750 g')
    expect(formatAmount('kg', 1500)).toBe('1.5 kg')
    expect(formatAmount('litre', 2000)).toBe('2 litres')
    expect(formatAmount('piece', 4)).toBe('4 pieces')
  })
})

describe('bag', () => {
  it('joins the same thing, but keeps different cuts apart', () => {
    let lines = addLine([], { slug: 'rui', prep: 'whole', amount: 1000 })
    lines = addLine(lines, { slug: 'rui', prep: 'cut', amount: 1000 })
    lines = addLine(lines, { slug: 'rui', prep: 'cut', amount: 2000 })
    expect(lines).toEqual([{ slug: 'rui', prep: 'whole', amount: 1000 }, { slug: 'rui', prep: 'cut', amount: 3000 }])
  })
  it('refuses what is sold out', () => expect(addLine([], { slug: 'enoki-mushrooms', amount: 100 })).toEqual([]))
  it('removes a line below one step', () => expect(setAmount([rice], rice, 0)).toEqual([]))
  it('adds delivery until it is free, and takes 5% off weekly orders', () => {
    expect(totals([rice])).toEqual({ subtotal: 460, discount: 0, delivery: 80, total: 540, untilFree: 1540 })
    const big = { ...rice, amount: 40000 }
    expect(totals([big], 'dhaka', 'weekly')).toEqual({ subtotal: 3680, discount: 184, delivery: 0, total: 3496, untilFree: 0 })
    expect(totals([big], 'outside').delivery).toBe(150)
    expect(totals([]).total).toBe(0)
  })
  it('knows what needs a cold box', () => {
    expect(cannotTravel([rice, { slug: 'milk', amount: 1000 }]).map((p) => p.slug)).toEqual(['milk'])
  })
  it('repairs saved data', () => {
    expect(parseBag('nonsense')).toEqual([])
    expect(parseBag([{ slug: 'gone', amount: 1 }, null, { slug: 'rui', prep: 'raw', amount: 1200 }, { slug: 'milk', amount: 'x' }])).toEqual([{ slug: 'rui', prep: 'whole', amount: 1000 }])
  })
})
