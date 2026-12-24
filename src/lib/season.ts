import { useHydrated } from './persisted'

/** The Bangla year as used in Bangladesh since 2019. `starts` is [month, day] in the common calendar. */
export const MONTHS = [
  { name: 'Boishakh', bn: 'বৈশাখ', starts: [4, 14], season: 'Summer' },
  { name: 'Joishtho', bn: 'জ্যৈষ্ঠ', starts: [5, 15], season: 'Summer' },
  { name: 'Asharh', bn: 'আষাঢ়', starts: [6, 15], season: 'Rains' },
  { name: 'Srabon', bn: 'শ্রাবণ', starts: [7, 16], season: 'Rains' },
  { name: 'Bhadro', bn: 'ভাদ্র', starts: [8, 16], season: 'Early autumn' },
  { name: 'Ashwin', bn: 'আশ্বিন', starts: [9, 16], season: 'Early autumn' },
  { name: 'Kartik', bn: 'কার্তিক', starts: [10, 17], season: 'Late autumn' },
  { name: 'Ogrohayon', bn: 'অগ্রহায়ণ', starts: [11, 16], season: 'Late autumn' },
  { name: 'Poush', bn: 'পৌষ', starts: [12, 16], season: 'Winter' },
  { name: 'Magh', bn: 'মাঘ', starts: [1, 15], season: 'Winter' },
  { name: 'Falgun', bn: 'ফাল্গুন', starts: [2, 14], season: 'Spring' },
  { name: 'Choitro', bn: 'চৈত্র', starts: [3, 15], season: 'Spring' },
] as const

/** Month 12 is Boishakh again. */
export const monthAt = (index: number) => MONTHS[index % 12]!

export interface BanglaDate {
  /** 1 to 31 */
  day: number
  /** 0 = Boishakh, 11 = Choitro */
  month: number
}

const DAY = 86_400_000

/** 25 December -> 10 Poush */
export function banglaDate(date: Date): BanglaDate {
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  // The current month is the one that started most recently, this year or last.
  const candidates = MONTHS.flatMap(({ starts: [month, day] }, index) =>
    [0, 1].map((back) => ({ index, start: Date.UTC(date.getFullYear() - back, month - 1, day) })),
  ).filter(({ start }) => start <= today)
  const current = candidates.reduce((latest, c) => (c.start > latest.start ? c : latest))
  return { day: Math.round((today - current.start) / DAY) + 1, month: current.index }
}

/** `null` in the prerendered page, because it cannot know when it will be read. */
export function useToday(): BanglaDate | null {
  return useHydrated() ? banglaDate(new Date()) : null
}

/** Months from `from` until something is fresh again. 0 means it is fresh now. */
export function monthsUntil(fresh: readonly number[], from: number): number {
  for (let wait = 0; wait < 12; wait++) if (fresh.includes((from + wait) % 12)) return wait
  return Infinity
}

/** The last month of the run that includes `from`, for "fresh until Falgun". */
export function lastMonth(fresh: readonly number[], from: number): number {
  let month = from
  while (fresh.includes((month + 1) % 12) && (month + 1) % 12 !== from) month = (month + 1) % 12
  return month
}

/** Short text about when a product is there, or an empty string before the date is known. */
export function seasonNote({ months, stock, step }: { months?: number[]; stock: number; step: number }, month: number | null): string {
  if (stock < step) return 'Sold out'
  if (!months) return 'All year'
  if (month === null) return ''
  const wait = monthsUntil(months, month)
  return wait === 0 ? `Fresh until ${monthAt(lastMonth(months, month)).name}` : `Back in ${monthAt(month + wait).name}`
}
