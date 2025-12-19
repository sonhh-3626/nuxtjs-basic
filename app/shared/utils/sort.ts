type SortOrder = 'asc' | 'desc'

export const  compare = <T>(a: T, b: T, order: SortOrder = 'asc'): number => {
  if (a === b) return 0

  const result = a > b ? 1 : -1
  return order === 'asc' ? result : -result
}
