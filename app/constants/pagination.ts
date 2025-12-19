export const PAGE_RANGE_DISPLAYED = 5;
export const PAGE_SIZE_OPTIONS = [
  { label: '16 hits per page', value: 16 },
  { label: '32 hits per page', value: 32 },
  { label: '64 hits per page', value: 64 },
] as const

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number]
