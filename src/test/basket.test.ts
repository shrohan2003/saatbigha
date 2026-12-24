import { describe, expect, it } from 'vitest'
import { findProduct, products } from '../data/products'
import { fillBasket, inSeason, readPlan, writePlan } from '../lib/basket'
import { applyFilters, readFilters, writeFilters } from '../lib/filters'

const POUSH = 8
const SRABON = 3
const plan = { people: 4, skip: [], without: [] }
const kinds = (lines: { slug: string }[]) => lines.map((l) => findProduct(l.slug)!.kind)

describe('weekly basket', () => {
  it('has every kind of food in every month, and only what is in season', () => {
    for (let month = 0; month < 12; month++) {
      const lines = fillBasket(plan, month)
      expect(new Set(kinds(lines)).size).toBe(8)
      expect(kinds(lines).filter((k) => k === 'vegetable').length).toBeGreaterThanOrEqual(3)
      expect(lines.every((l) => inSeason(findProduct(l.slug)!, month) && l.amount <= findProduct(l.slug)!.stock)).toBe(true)
    }
  })
  it('puts short seasons first', () => {
    expect(fillBasket(plan, SRABON).map((l) => l.slug)).toContain('mangoes')
    expect(fillBasket(plan, POUSH).map((l) => l.slug)).toContain('sweet-potatoes')
  })
  it('grows with the family', () => {
    const rice = (people: number) => fillBasket({ ...plan, people }, POUSH)[0]!.amount
    expect(rice(2)).toBe(3000)
    expect(rice(6)).toBe(8500)
  })
  it('leaves out what you do not eat and adds dal instead', () => {
    const lines = fillBasket({ ...plan, skip: ['fish', 'meat', 'egg'] }, POUSH)
    expect(kinds(lines)).not.toContain('fish')
    expect(lines.find((l) => l.slug === 'red-lentils')!.amount).toBe(3000)
  })
  it('swaps one thing for the next best', () => {
    const lines = fillBasket({ ...plan, without: ['tomatoes'] }, POUSH).map((l) => l.slug)
    expect(lines).not.toContain('tomatoes')
    expect(lines).toContain('pumpkin')
  })
  it('survives the address bar', () => {
    const chosen = { people: 2, skip: ['fish' as const], without: ['potatoes'] }
    expect(readPlan(writePlan(chosen))).toEqual(chosen)
    expect(readPlan(new URLSearchParams('people=99&skip=stones&without=gold'))).toEqual(plan)
  })
})

describe('filters', () => {
  const find = (query: string, month = POUSH) => applyFilters(products, readFilters(new URLSearchParams(query)), month).map((p) => p.slug)
  it('searches in English, Bangla and in Bangla written with English letters', () => {
    expect(find('q=lentils')).toEqual(['red-lentils'])
    expect(find('q=রুই')).toEqual(['rui'])
    expect(find('q=morich')).toEqual(['chillies'])
  })
  it('joins plot, season and courier', () => {
    expect(find('plot=5')).toHaveLength(4)
    expect(find('plot=5&fresh=1')).toEqual(['rui', 'katla', 'small-fish'])
    expect(find('plot=6&courier=1')).toEqual(['hen-eggs', 'duck-eggs', 'ghee'])
  })
  it('sorts by price', () => expect(find('sort=dear')[0]).toBe('ghee'))
  it('ignores values it does not know', () => {
    expect(writeFilters(readFilters(new URLSearchParams('plot=12&sort=toString&fresh=yes'))).toString()).toBe('')
  })
})

describe('products', () => {
  it('have unique addresses and stock in whole steps', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length)
    expect(products.length).toBeGreaterThanOrEqual(20)
    expect(products.every((p) => p.stock % p.step === 0)).toBe(true)
  })
})
