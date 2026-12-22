export type LibraryItem = {
  id: string
  label: string
  count?: number
}

export type ShareLink = {
  id: string
  label: string
  expiresAt: string
}

export type VideoAsset = {
  key: string
  fileName: string
  size: number
  uploadedAt: string
  url: string
}

export type UploadStatus = 'pending' | 'uploading' | 'done' | 'error'

export type UploadTask = {
  id: string
  fileName: string
  size: number
  progress: number
  status: UploadStatus
  error?: string
}
