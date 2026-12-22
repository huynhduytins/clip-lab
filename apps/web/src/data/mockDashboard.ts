import type { LibraryItem, ShareLink } from '@/types/dashboard'

export const libraryItems: LibraryItem[] = [
  { id: 'assets', label: 'Assets', count: 24 },
  { id: 'collections', label: 'Collections', count: 8 },
  { id: 'connections', label: 'C2C Connections', count: 3 },
  { id: 'deleted', label: 'Recently Deleted' },
]

export const shareLinks: ShareLink[] = [
  { id: 'all', label: 'All Share Links', expiresAt: 'Never' },
  { id: 'social', label: 'Social Ad Set', expiresAt: 'Oct 10, 2026' },
]
