export function formatDate(date: string | Date, locale = 'ko-KR'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date))
}

export function formatNumber(value: number, locale = 'ko-KR'): string {
  return new Intl.NumberFormat(locale).format(value)
}

export function formatCurrency(value: number, locale = 'ko-KR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'KRW',
  }).format(value)
}
