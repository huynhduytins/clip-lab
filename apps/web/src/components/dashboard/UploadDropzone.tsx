import { useState, type DragEvent } from 'react'

type UploadDropzoneProps = {
  onFiles: (files: File[]) => void
  onUploadClick: () => void
}

function UploadIcon() {
  return (
    <svg aria-hidden="true" className="h-10 w-10 text-slate-500" viewBox="0 0 24 24" fill="none">
      <path
        d="M7.5 17.5H6a4 4 0 1 1 .9-7.9A5.5 5.5 0 0 1 18 10.8a3.7 3.7 0 0 1-.3 6.7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path d="M12 15.5V8.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      <path d="m9.5 11 2.5-2.5L14.5 11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

export function UploadDropzone({ onFiles, onUploadClick }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event: DragEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false)
    }
  }

  const handleDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    setIsDragging(false)
    const files = Array.from(event.dataTransfer.files)
    if (files.length > 0) onFiles(files)
  }

  return (
    <section
      className={`rounded-3xl border border-dashed px-4 py-14 text-center transition sm:px-6 ${
        isDragging ? 'border-violet-400 bg-violet-500/10' : 'border-slate-700 bg-slate-900/40'
      }`}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4">
        <UploadIcon />
        <p className="text-sm text-slate-400">
          {isDragging ? 'Drop to upload' : 'Drag video files here to upload.'}
        </p>
        <button
          className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
          onClick={onUploadClick}
          type="button"
        >
          Upload
        </button>
      </div>
    </section>
  )
}
