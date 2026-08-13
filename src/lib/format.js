const MN_MONTHS = [
  '1-р сар', '2-р сар', '3-р сар', '4-р сар', '5-р сар', '6-р сар',
  '7-р сар', '8-р сар', '9-р сар', '10-р сар', '11-р сар', '12-р сар',
]

/** Formats an ISO date string for display, without depending on Intl locale data. */
export function formatDate(iso, lang = 'mn') {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  if (lang === 'mn') return `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')} · ${MN_MONTHS[m - 1]}`
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
