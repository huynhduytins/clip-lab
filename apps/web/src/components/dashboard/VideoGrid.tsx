import type { VideoAsset } from '@/types/dashboard'
import { VideoCard } from '@/components/dashboard/VideoCard'

type VideoGridProps = {
  videos: VideoAsset[]
  isLoading: boolean
  error?: string
  onRetry: () => void
}

export function VideoGrid({ videos, isLoading, error, onRetry }: VideoGridProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Recent Assets</h2>
        <p className="text-xs text-slate-500">{videos.length} videos</p>
      </div>

      {error ? (
        <div className="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          <span>Could not load videos: {error}</span>
          <button className="font-medium underline" onClick={onRetry} type="button">
            Retry
          </button>
        </div>
      ) : null}

      {isLoading && videos.length === 0 ? <p className="text-sm text-slate-500">Loading videos…</p> : null}

      {!isLoading && !error && videos.length === 0 ? (
        <p className="text-sm text-slate-500">No videos yet. Upload one to get started.</p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {videos.map((video) => (
          <VideoCard key={video.key} video={video} />
        ))}
      </div>
    </section>
  )
}
