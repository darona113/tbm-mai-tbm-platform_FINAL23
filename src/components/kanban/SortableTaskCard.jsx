import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppDispatch } from '../../state/AppState.jsx'

function priorityColor(p) {
  if (p === 'P0') return 'text-red-300 border-red-500/25'
  if (p === 'P1') return 'text-neon-500 border-neon-500/25'
  if (p === 'P2') return 'text-white/80 border-white/10'
  return 'text-white/60 border-white/10'
}

export default function SortableTaskCard({ task, users }) {
  const dispatch = useAppDispatch()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }

  const assignee = users.find((u) => u.id === task.assigneeId)

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={
        'group rounded-2xl border bg-black/25 p-3 shadow-card ' +
        (isDragging ? 'border-neon-500/60 shadow-glow' : 'border-white/10 hover:border-neon-500/30')
      }
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{task.title}</div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className={'rounded-full border px-2 py-0.5 text-[10px] font-bold ' + priorityColor(task.priority)}>
              {task.priority}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70">
              {task.points} sp
            </span>
          </div>
        </div>

        <button
          className="focus-ring rounded-xl border border-white/10 bg-white/5 p-2 opacity-60 transition hover:opacity-100"
          title="Перетащить"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-xl bg-neon-500/15 text-[11px] font-extrabold text-neon-500 grid place-items-center">
            {assignee?.name?.slice(0, 1) ?? '?'}
          </div>
          <div className="text-xs text-white/70">{assignee?.name ?? '—'}</div>
        </div>
        <button
          className="text-[11px] font-semibold text-white/60 hover:text-neon-500"
          onClick={() => dispatch({ type: 'kanban/taskEdit', taskId: task.id, patch: { priority: task.priority === 'P0' ? 'P2' : 'P0' } })}
          title="Быстро переключить приоритет"
        >
          boost
        </button>
      </div>
    </motion.div>
  )
}
