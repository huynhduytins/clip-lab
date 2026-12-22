import { useRef, type ChangeEvent } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { UploadDropzone } from '@/components/dashboard/UploadDropzone'
import { UploadQueue } from '@/components/dashboard/UploadQueue'
import { VideoGrid } from '@/components/dashboard/VideoGrid'
import { libraryItems, shareLinks } from '@/data/mockDashboard'
import { useVideoLibrary } from '@/hooks/useVideoLibrary'

export function DashboardPage() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { videos, isLoading, loadError, refresh, uploads, uploadFiles, clearFinished } = useVideoLibrary()

  const openFilePicker = () => fileInputRef.current?.click()

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) uploadFiles(files)
    event.target.value = ''
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 md:grid md:grid-cols-[260px_1fr]">
      <Sidebar libraryItems={libraryItems} membersCount={3} projectName="Clip Lab" shareLinks={shareLinks} />

      <main className="space-y-6 p-4 md:h-screen md:overflow-y-auto md:p-8">
        <DashboardHeader onUploadClick={openFilePicker} title="Assets" visibleFieldsCount={4} />

        <input accept="video/*" className="hidden" multiple onChange={handleFileChange} ref={fileInputRef} type="file" />

        <UploadDropzone onFiles={uploadFiles} onUploadClick={openFilePicker} />
        <UploadQueue onClearFinished={clearFinished} tasks={uploads} />
        <VideoGrid error={loadError} isLoading={isLoading} onRetry={refresh} videos={videos} />
      </main>
    </div>
  )
}
