import React, { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, SectionTitle, Pill } from '../components/ui.jsx'
import { useAppState } from '../state/AppState.jsx'

export default function AnalyticsPage() {
  const { kanban, users } = useAppState()

  const byColumn = useMemo(() => {
    return kanban.columns.map((c) => ({
      name: c.title,
      value: kanban.tasks.filter((t) => t.columnId === c.id).length
    }))
  }, [kanban.columns, kanban.tasks])

  const byAssignee = useMemo(() => {
    const map = new Map()
    for (const u of users) map.set(u.id, 0)
    for (const t of kanban.tasks) {
      if (t.columnId !== 'c_done') continue
      map.set(t.assigneeId, (map.get(t.assigneeId) || 0) + (t.points || 1))
    }
    return users
      .map((u) => ({ name: u.name, points: map.get(u.id) || 0 }))
      .sort((a, b) => b.points - a.points)
  }, [kanban.tasks, users])

  const kpis = useMemo(() => {
    const total = kanban.tasks.length
    const done = kanban.tasks.filter((t) => t.columnId === 'c_done').length
    const wip = kanban.tasks.filter((t) => t.columnId === 'c_doing' || t.columnId === 'c_review').length
    const p0 = kanban.tasks.filter((t) => t.priority === 'P0').length
    return { total, done, wip, p0, progress: total ? Math.round((done / total) * 100) : 0 }
  }, [kanban.tasks])

  return (
    <div className="space-y-4">
      <SectionTitle
        title="Аналитика"
        subtitle="Статус задач, вклад участников и общий прогресс"
        right={<Pill>{kpis.progress}% прогресса</Pill>}
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
        <Card>
          <div className="text-xs font-semibold text-white/60">Всего задач</div>
          <div className="mt-2 text-3xl font-black">{kpis.total}</div>
        </Card>
        <Card>
          <div className="text-xs font-semibold text-white/60">Done</div>
          <div className="mt-2 text-3xl font-black text-neon-500">{kpis.done}</div>
        </Card>
        <Card>
          <div className="text-xs font-semibold text-white/60">WIP</div>
          <div className="mt-2 text-3xl font-black">{kpis.wip}</div>
        </Card>
        <Card>
          <div className="text-xs font-semibold text-white/60">P0 (срочно)</div>
          <div className="mt-2 text-3xl font-black">{kpis.p0}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <Card>
          <div className="text-sm font-extrabold tracking-tight">Распределение задач по статусам</div>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip contentStyle={{ background: '#ffffff', color: '#000000', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 12 }} />
                <Pie dataKey="value" data={byColumn} innerRadius={55} outerRadius={95} paddingAngle={2} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white/60">
            {byColumn.map((x) => (
              <div key={x.name} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="font-semibold text-white/70">{x.name}</div>
                <div className="mt-1">{x.value}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="text-sm font-extrabold tracking-tight">Вклад участников</div>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byAssignee} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                <CartesianGrid strokeOpacity={0.12} />
                <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} axisLine={{ strokeOpacity: 0.12 }} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} axisLine={{ strokeOpacity: 0.12 }} tickLine={false} />
                <Tooltip contentStyle={{ background: '#ffffff', color: '#000000', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 12 }} />
                <Bar dataKey="points" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-xs text-white/50">
          </div>
        </Card>
      </div>
    </div>
  )
}
