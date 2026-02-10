import React, { useMemo } from 'react'
import {
  DndContext,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove
} from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { nanoid } from 'nanoid'
import { Plus, User } from 'lucide-react'
import { Button, Card, Pill, Select, TextInput } from '../ui.jsx'
import Modal from '../common/Modal.jsx'
import SortableTaskCard from './SortableTaskCard.jsx'
import { useAppDispatch, useAppState } from '../../state/AppState.jsx'

function Column({ column, tasks, users, onCreateTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  return (
    <div
      ref={setNodeRef}
      className={
        'flex h-full min-w-[280px] flex-col rounded-2xl border border-white/10 bg-white/5 p-3 transition ' +
        (isOver ? 'border-neon-500/50 shadow-glow' : '')
      }
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="text-sm font-extrabold tracking-tight">{column.title}</div>
        <Pill className="text-[11px]">{tasks.length}</Pill>
      </div>

      <div className="no-scrollbar flex-1 space-y-2 overflow-auto">
        {tasks.map((t) => (
          <SortableTaskCard key={t.id} task={t} users={users} />
        ))}
      </div>

      <Button variant="ghost" size="sm" className="mt-3" onClick={() => onCreateTask(column.id)}>
        <Plus size={16} /> Добавить задачу
      </Button>
    </div>
  )
}

export default function KanbanBoard({ projectId, teamId }) {
  const { kanban, users, session } = useAppState()
  const dispatch = useAppDispatch()

  const columns = kanban.columns
  const tasks = kanban.tasks

  const tasksByColumn = useMemo(() => {
    const map = {}
    for (const c of columns) map[c.id] = []
    for (const t of tasks) {
      if (!map[t.columnId]) map[t.columnId] = []
      map[t.columnId].push(t)
    }
    for (const c of columns) {
      map[c.id].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    }
    return map
  }, [columns, tasks])

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))

  function findContainer(id) {
    if (columns.some((c) => c.id === id)) return id
    const t = tasks.find((x) => x.id === id)
    return t?.columnId
  }

  function onDragEnd(event) {
    const { active, over } = event
    if (!over) return
    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const fromCol = findContainer(activeId)
    const toCol = findContainer(overId)
    if (!fromCol || !toCol) return

    const fromTasks = [...tasksByColumn[fromCol]]
    const toTasks = fromCol === toCol ? fromTasks : [...tasksByColumn[toCol]]

    const activeIndex = fromTasks.findIndex((t) => t.id === activeId)
    const overIndex = toCol === overId ? toTasks.length : toTasks.findIndex((t) => t.id === overId)

    if (fromCol === toCol) {
      const newArr = arrayMove(fromTasks, activeIndex, overIndex)

      newArr.forEach((t, idx) => {
        dispatch({ type: 'kanban/taskEdit', taskId: t.id, patch: { order: (idx + 1) * 10 } })
      })
      return
    }

    const moved = fromTasks[activeIndex]
    const nextTo = [...toTasks]
    nextTo.splice(Math.max(0, overIndex), 0, { ...moved, columnId: toCol })

    dispatch({ type: 'kanban/taskEdit', taskId: moved.id, patch: { columnId: toCol } })

    const newFrom = fromTasks.filter((t) => t.id !== moved.id)
    newFrom.forEach((t, idx) => {
      dispatch({ type: 'kanban/taskEdit', taskId: t.id, patch: { order: (idx + 1) * 10 } })
    })
    nextTo.forEach((t, idx) => {
      dispatch({ type: 'kanban/taskEdit', taskId: t.id, patch: { order: (idx + 1) * 10 } })
    })
  }

  const [modal, setModal] = React.useState({ open: false, columnId: null })
  const [title, setTitle] = React.useState('')
  const [assigneeId, setAssigneeId] = React.useState(session.userId)
  const [priority, setPriority] = React.useState('P2')
  const [points, setPoints] = React.useState(3)

  function openCreate(columnId) {
    setTitle('')
    setAssigneeId(session.userId)
    setPriority('P2')
    setPoints(3)
    setModal({ open: true, columnId })
  }

  function createTask() {
    const colId = modal.columnId
    if (!colId) return
    const maxOrder = Math.max(0, ...tasksByColumn[colId].map((t) => t.order ?? 0))
    const task = {
      id: 'task_' + nanoid(6),
      title: title.trim() || 'Новая задача',
      assigneeId,
      columnId: colId,
      order: maxOrder + 10,
      priority,
      points: Number(points) || 1,
      projectId,
      teamId
    }
    dispatch({ type: 'kanban/taskCreate', task })
    setModal({ open: false, columnId: null })
  }

  return (
    <Card className="p-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-lg font-extrabold tracking-tight">Бэклог проекта · Доска задач</div>
          <div className="mt-1 text-sm text-white/60">
            Перетаскивайте задачи между колонками.
          </div>
        </div>
      </div>

      <div className="mt-4">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={onDragEnd}
        >
          <div className="no-scrollbar flex gap-3 overflow-x-auto overscroll-x-contain touch-pan-x pb-2">
            {columns.map((col) => (
              <SortableContext
                key={col.id}
                items={tasksByColumn[col.id].map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <Column
                  column={col}
                  tasks={tasksByColumn[col.id]}
                  users={users}
                  onCreateTask={openCreate}
                />
              </SortableContext>
            ))}
          </div>
        </DndContext>
      </div>

      <Modal
        open={modal.open}
        title="Новая задача"
        onClose={() => setModal({ open: false, columnId: null })}
        footer={
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-white/50">Колонка: {columns.find((c) => c.id === modal.columnId)?.title}</div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setModal({ open: false, columnId: null })}>Отмена</Button>
              <Button size="sm" onClick={createTask}>Создать</Button>
            </div>
          </div>
        }
      >
        <div className="space-y-3">
          <TextInput label="Название" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например: сверстать страницу кейса" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Select label="Исполнитель" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </Select>
            <Select label="Приоритет" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="P0">P0 (срочно)</option>
              <option value="P1">P1 (высокий)</option>
              <option value="P2">P2 (норм)</option>
              <option value="P3">P3 (низкий)</option>
            </Select>
          </div>
          <TextInput
            label="Story points"
            type="number"
            min={1}
            max={13}
            value={points}
            onChange={(e) => setPoints(e.target.value)}
          />
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/60">
            <div className="flex items-center gap-2 font-semibold text-white/70"><User size={14} className="opacity-70" /> Подсказка</div>
            <div className="mt-1">Пиши задачу как результат: “пользователь может…”, “посчитать…”, “сверстать…”</div>
          </div>
        </div>
      </Modal>
    </Card>
  )
}
