const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

function parseUtcDate(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim())
  if (match) {
    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])
    const date = new Date(Date.UTC(year, month - 1, day))
    return Number.isNaN(date.getTime()) ? null : date
  }
  const fallback = new Date(dateStr)
  return Number.isNaN(fallback.getTime()) ? null : fallback
}

/**
 * Formats a date string as "Fri Aug 12 2022" in UTC (matches v1 shelf cards).
 */
export function formatCardDate(dateStr: string): string {
  const date = parseUtcDate(dateStr)
  if (!date) return dateStr
  const dayName = DAYS[date.getUTCDay()]
  const monthName = MONTHS[date.getUTCMonth()]
  const dayNum = String(date.getUTCDate()).padStart(2, '0')
  const year = date.getUTCFullYear()
  return `${dayName} ${monthName} ${dayNum} ${year}`
}

/**
 * Formats a date string as "7/1/2022" in UTC (matches v1 article header).
 */
export function formatArticleDate(dateStr: string): string {
  const date = parseUtcDate(dateStr)
  if (!date) return dateStr
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()
  const year = date.getUTCFullYear()
  return `${month}/${day}/${year}`
}
