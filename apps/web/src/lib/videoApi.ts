import type { VideoAsset } from '@/types/dashboard'

const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

type UploadTicket = {
  key: string
  uploadUrl: string
  expiresIn: number
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = Array.isArray(body?.message) ? body.message.join(', ') : body?.message
    throw new Error(message ?? `Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function listVideos() {
  return request<VideoAsset[]>('/videos')
}

export function getVideo(key: string) {
  return request<VideoAsset>(`/videos/object?key=${encodeURIComponent(key)}`)
}

export function createUploadTicket(file: File) {
  return request<UploadTicket>('/videos/uploads', {
    method: 'POST',
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      size: file.size,
    }),
  })
}

export function putFileToStorage(uploadUrl: string, file: File, onProgress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', uploadUrl)
    xhr.setRequestHeader('Content-Type', file.type)

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve()
      } else {
        reject(new Error(`Storage rejected the upload (status ${xhr.status})`))
      }
    }
    xhr.onerror = () => reject(new Error('Network error while uploading to storage'))

    xhr.send(file)
  })
}
