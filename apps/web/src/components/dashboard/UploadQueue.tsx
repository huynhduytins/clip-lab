import { formatBytes } from '@/lib/format'
import type { UploadTask } from '@/types/dashboard'

type UploadQueueProps = {
  tasks: UploadTask[]
  onClearFinished: () => void
}

const statusLabel: Record<UploadTask['status'], string> = {
  pending: 'Waiting',
  uploading: 'Uploading',
  done: 'Uploaded',
  error: 'Failed',
}

function UploadRow({ task }: { task: UploadTask }) {
  const barClass =
    task.status === 'error' ? 'bg-rose-500' : task.status === 'done' ? 'bg-emerald-500' : 'bg-violet-500'

  return (
    <li className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="truncate text-slate-100">{task.fileName}</p>
        <p className="shrink-0 text-xs text-slate-400">
          {formatBytes(task.size)} · {statusLabel[task.status]}
          {task.status === 'uploading' ? ` ${task.progress}%` : ''}
        </p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-[width] ${barClass}`}
          style={{ width: `${task.status === 'error' ? 100 : task.progress}%` }}
        />
      </div>
      {task.error ? <p className="text-xs text-rose-300">{task.error}</p> : null}
    </li>
  )
}

export function UploadQueue({ tasks, onClearFinished }: UploadQueueProps) {
  if (tasks.length === 0) return null

  const hasFinished = tasks.some((task) => task.status === 'done' || task.status === 'error')

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Uploads</h2>
        {hasFinished ? (
          <button className="text-xs text-slate-400 transition hover:text-slate-200" onClick={onClearFinished} type="button">
            Clear finished
          </button>
        ) : null}
      </div>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <UploadRow key={task.id} task={task} />
        ))}
      </ul>
    </section>
  )
}
