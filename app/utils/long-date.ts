/** "2027-01-04" from a date input as "Monday 4 January 2027". Empty when there is no date yet. */
export function longDate(day: string): string {
  const date = new Date(`${day}T00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '')
}
