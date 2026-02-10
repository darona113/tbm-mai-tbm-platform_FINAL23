import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Flame, FolderKanban, Users } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, Button, Pill, SectionTitle } from '../components/ui.jsx'
import { NotificationList } from '../components/AppShell.jsx'
import { useAppState } from '../state/AppState.jsx'

function Stat({ icon: Icon, title, value, hint }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold text-white/60">{title}</div>
        <Icon size={16} className="opacity-70" />
      </div>
      <div className="mt-2 text-2xl font-black tracking-tight">{value}</div>
      {hint ? <div className="mt-1 text-xs text-white/50">{hint}</div> : null}
    </div>
  )
}

export default function DashboardPage() {
  const { projects, teams, updates, kanban, users, session } = useAppState()

  const myTeam = teams.find((t) => t.members.some((m) => m.userId === session.userId))
  const myProject = projects.find((p) => p.id === myTeam?.projectId) ?? projects[0]

  const total = kanban.tasks.length
  const done = kanban.tasks.filter((t) => t.columnId === 'c_done').length
  const doing = kanban.tasks.filter((t) => t.columnId === 'c_doing' || t.columnId === 'c_review').length
  const backlog = kanban.tasks.filter((t) => t.columnId === 'c_backlog' || t.columnId === 'c_todo').length

  const progress = total ? Math.round((done / total) * 100) : 0

  const chart = useMemo(() => {

    const base = [0, 1, 1, 2, 2, 3, 3, done]
    return base.map((v, i) => ({ w: `W${i + 1}`, done: Math.min(v, done), target: Math.max(2, Math.round((i + 1) * 0.8)) }))
  }, [done])

  const lastUpdates = updates
    .filter((u) => u.projectId === myProject?.id)
    .slice(0, 3)

  return (
    <div className="space-y-4">
      <SectionTitle
        title="Дашборд"
        subtitle=""
        right={
          <div className="flex gap-2">
            <Link to="/cases">
              <Button variant="ghost" size="sm">
                <FolderKanban size={16} /> Кейсы
              </Button>
            </Link>
            <Link to={`/cases/${myProject?.id || 'p1'}`}>
              <Button size="sm">
                Открыть проект <ArrowUpRight size={16} />
              </Button>
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white/60">Текущий кейс</div>
              <div className="mt-1 text-xl font-black tracking-tight">{myProject?.title}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {myProject?.tags?.map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
            </div>
            <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-right sm:block">
              <div className="text-xs font-semibold text-white/60">Прогресс</div>
              <div className="mt-1 text-3xl font-black text-neon-500">{progress}%</div>
              <div className="mt-1 text-xs text-white/50">done {done}/{total}</div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-white/60">Движение выполнения</div>
            </div>
            <div className="mt-3 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chart} margin={{ left: 0, right: 8, top: 10, bottom: 0 }}>
                  <CartesianGrid strokeOpacity={0.12} />
                  <XAxis dataKey="w" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} axisLine={{ strokeOpacity: 0.12 }} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} axisLine={{ strokeOpacity: 0.12 }} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'rgba(10,10,12,0.9)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12 }} />
                  <Area type="monotone" dataKey="target" strokeOpacity={0.0} fillOpacity={0.12} />
                  <Area type="monotone" dataKey="done" strokeOpacity={0.0} fillOpacity={0.28} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Stat icon={CheckCircle2} title="Done" value={done} hint="готово" />
            <Stat icon={Flame} title="In progress" value={doing} hint="в работе" />
            <Stat icon={FolderKanban} title="Backlog" value={backlog} hint="в очереди" />
            <Stat icon={Users} title="Команда" value={myTeam?.members?.length ?? 0} hint="участников" />
          </div>

          <Card>
            <div className="text-sm font-extrabold tracking-tight">Обновления заказчика</div>
            <div className="mt-2 space-y-2">
              {lastUpdates.map((u) => (
                <motion.div
                  key={u.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <div className="text-xs font-semibold text-white/60">{u.at} · {u.type}</div>
                  <div className="mt-1 text-sm font-semibold">{u.title}</div>
                  <div className="mt-1 text-xs text-white/60">{u.text}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-3">
              <Link to={`/cases/${myProject?.id || 'p1'}`}>
                <Button variant="ghost" size="sm" className="w-full">Открыть ленту полностью</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <Card>
          <div className="text-sm font-extrabold tracking-tight">Уведомления</div>
          <div className="mt-3">
            <NotificationList />
          </div>
        </Card>

        <Card>
          <div className="text-sm font-extrabold tracking-tight">Участники команды</div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(myTeam?.members ?? []).map((m) => {
              const u = users.find((x) => x.id === m.userId)
              return (
                <div key={m.userId} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-sm font-semibold">{u?.name}</div>
                  <div className="mt-1 text-xs text-white/60">{u?.group}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(u?.skills ?? []).slice(0, 3).map((s) => (
                      <span key={s} className="badge">{s}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-3">
            <Link to="/team"><Button variant="ghost" size="sm" className="w-full">Управлять ролями</Button></Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
