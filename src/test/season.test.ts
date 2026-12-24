import { describe, expect, it } from 'vitest'
import { banglaDate, lastMonth, MONTHS, monthsUntil, seasonNote } from '../lib/season'

const on = (text: string) => {
  const { day, month } = banglaDate(new Date(`${text}T12:00:00`))
  return `${day} ${MONTHS[month]!.name}`
}

describe('Bangla calendar', () => {
  it('knows the national days', () => {
    expect(on('2026-02-21')).toBe('8 Falgun')
    expect(on('2026-03-26')).toBe('12 Choitro')
    expect(on('2026-04-14')).toBe('1 Boishakh')
    expect(on('2026-12-16')).toBe('1 Poush')
  })
  it('carries Poush over the new year', () => {
    expect(on('2026-12-31')).toBe('16 Poush')
    expect(on('2027-01-01')).toBe('17 Poush')
    expect(on('2027-01-14')).toBe('30 Poush')
    expect(on('2027-01-15')).toBe('1 Magh')
  })
  it('counts leap day', () => expect(on('2028-02-29')).toBe('16 Falgun'))
})

describe('seasons', () => {
  const melon = { months: [10, 11, 0], stock: 9000, step: 1000 }
  it('runs across the turn of the year', () => {
    expect(lastMonth(melon.months, 10)).toBe(0)
    expect(monthsUntil(melon.months, 8)).toBe(2)
    expect(monthsUntil(melon.months, 1)).toBe(9)
  })
  it('says it in words', () => {
    expect(seasonNote(melon, 11)).toBe('Fresh until Boishakh')
    expect(seasonNote(melon, 8)).toBe('Back in Falgun')
    expect(seasonNote({ stock: 5, step: 1 }, 8)).toBe('All year')
    expect(seasonNote({ stock: 0, step: 100 }, 8)).toBe('Sold out')
  })
})
