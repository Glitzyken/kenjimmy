import { describe, expect, it } from 'vitest'
import { formatArticleDate, formatCardDate } from '~/utils/dates'

describe('date formatting utilities', () => {
  it('formats card dates in UTC matching v1 shelf cards', () => {
    expect(formatCardDate('2022-08-12')).toBe('Fri Aug 12 2022')
    expect(formatCardDate('2022-07-01')).toBe('Fri Jul 01 2022')
    expect(formatCardDate('2021-01-30')).toBe('Sat Jan 30 2021')
    expect(formatCardDate('2021-01-23')).toBe('Sat Jan 23 2021')
    expect(formatCardDate('2020-10-16')).toBe('Fri Oct 16 2020')
  })

  it('formats article header dates in UTC matching v1 articles', () => {
    expect(formatArticleDate('2022-07-01')).toBe('7/1/2022')
    expect(formatArticleDate('2022-08-12')).toBe('8/12/2022')
    expect(formatArticleDate('2020-10-16')).toBe('10/16/2020')
  })

  it('returns the original string for invalid dates', () => {
    expect(formatCardDate('not-a-date')).toBe('not-a-date')
    expect(formatArticleDate('not-a-date')).toBe('not-a-date')
  })
})
