export interface SortOption {
  label: string
  sortBy: 'price' | null
  order: 'asc' | 'desc' | null
}

export const SORT_OPTIONS: SortOption[] = [
  { label: 'Featured', sortBy: null, order: null },
  { label: 'Price asc', sortBy: 'price', order: 'asc' },
  { label: 'Price desc', sortBy: 'price', order: 'desc' },
]
