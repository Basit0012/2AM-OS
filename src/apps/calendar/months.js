const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const monthNumber = (year, month) => Number(year) * 12 + MONTHS.indexOf(month)

/** Whether a period such as 'Dec 2026', 'Sep - Dec 2026' or 'Aug 2023 - May 2027' covers a month. */
export function covers(period, date) {
  const match = period.match(/^(?:([A-Z][a-z]{2})(?: (\d{4}))? - )?([A-Z][a-z]{2}) (\d{4})$/)
  if (!match) return false
  const [, startMonth, startYear, endMonth, endYear] = match
  const end = monthNumber(endYear, endMonth)
  const start = startMonth ? monthNumber(startYear ?? endYear, startMonth) : end
  const month = date.getFullYear() * 12 + date.getMonth()
  return start <= month && month <= end
}

/** The days of a month, after one empty slot for each weekday before the 1st. Weeks start on Sunday. */
export function monthDays(date) {
  const first = new Date(date.getFullYear(), date.getMonth(), 1)
  const length = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  return [...Array(first.getDay()).fill(null), ...Array.from({ length }, (_, index) => index + 1)]
}
