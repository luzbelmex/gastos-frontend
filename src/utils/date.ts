export function formatDisplayDate(value: string): string {
  const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  return isoDate ? `${isoDate[3]}/${isoDate[2]}/${isoDate[1]}` : value
}
