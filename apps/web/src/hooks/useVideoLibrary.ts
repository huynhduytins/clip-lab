import { useCallback, useEffect, useState } from 'react'
import { createUploadTicket, getVideo, listVideos, putFileToStorage } from '@/lib/videoApi'
import type { UploadTask, VideoAsset } from '@/types/dashboard'

export function useVideoLibrary() {
  const [videos, setVideos] = useState<VideoAsset[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string>()
  const [uploads, setUploads] = useState<UploadTask[]>([])

  const refresh = useCallback(async () => {
    setIsLoading(true)
    setLoadError(undefined)
    try {
      setVideos(await listVideos())
    } catch (error) {
      setLoadError((error as Error).message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const updateTask = useCallback((id: string, patch: Partial<UploadTask>) => {
    setUploads((tasks) => tasks.map((task) => (task.id === id ? { ...task, ...patch } : task)))
  }, [])

  const uploadOne = useCallback(
    async (task: UploadTask, file: File) => {
      try {
        updateTask(task.id, { status: 'uploading' })
        const ticket = await createUploadTicket(file)
        await putFileToStorage(ticket.uploadUrl, file, (progress) => updateTask(task.id, { progress }))
        updateTask(task.id, { status: 'done', progress: 100 })

        const video = await getVideo(ticket.key)
        setVideos((current) => [video, ...current.filter((item) => item.key !== video.key)])
      } catch (error) {
        updateTask(task.id, { status: 'error', error: (error as Error).message })
      }
    },
    [updateTask],
  )

  const uploadFiles = useCallback(
    (files: File[]) => {
      const entries = files.map((file) => {
        const task: UploadTask = {
          id: crypto.randomUUID(),
          fileName: file.name,
          size: file.size,
          progress: 0,
          status: 'pending',
        }
        if (!file.type.startsWith('video/')) {
          task.status = 'error'
          task.error = 'Only video files are supported'
        }
        return { task, file }
      })

      setUploads((tasks) => [...entries.map((entry) => entry.task), ...tasks])

      for (const { task, file } of entries) {
        if (task.status === 'pending') {
          uploadOne(task, file)
        }
      }
    },
    [uploadOne],
  )

  const clearFinished = useCallback(() => {
    setUploads((tasks) => tasks.filter((task) => task.status === 'pending' || task.status === 'uploading'))
  }, [])

  return { videos, isLoading, loadError, refresh, uploads, uploadFiles, clearFinished }
}
