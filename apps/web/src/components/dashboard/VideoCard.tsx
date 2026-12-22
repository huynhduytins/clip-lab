import { formatBytes, formatRelativeTime } from '@/lib/format'
import type { VideoAsset } from '@/types/dashboard'

type VideoCardProps = {
  video: VideoAsset
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
      <video className="aspect-video w-full bg-black object-contain" controls preload="metadata" src={video.url}>
        <track kind="captions" />
      </video>
      <div className="space-y-3 p-4">
        <h3 className="truncate text-sm font-medium text-slate-100" title={video.fileName}>
          {video.fileName}
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
          <p>Size: {formatBytes(video.size)}</p>
          <p>Uploaded: {formatRelativeTime(video.uploadedAt)}</p>
        </div>
      </div>
    </article>
  )
}
