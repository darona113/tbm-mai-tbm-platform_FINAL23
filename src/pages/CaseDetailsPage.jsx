import React, { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, Paperclip, Building2, Calendar, Target } from 'lucide-react'
import { nanoid } from 'nanoid'
import { Button, Card, Pill, SectionTitle, Select, TextInput, Divider } from '../components/ui.jsx'
import { useAppDispatch, useAppState } from '../state/AppState.jsx'
import { COMPANIES } from '../data/mock.js'
import KanbanBoard from '../components/kanban/KanbanBoard.jsx'

function UpdateCard({ u }) {
  const icon = u.type === 'file' ? <Paperclip size={16} className="opacity-70" /> : <Plus size={16} className="opacity-70" />
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
          {icon}
          {u.at} · {u.type}
        </div>
        <Pill className="text-[11px]">update</Pill>
      </div>
      <div className="mt-2 text-sm font-extrabold">{u.title}</div>
      <div className="mt-1 text-sm text-white/60">{u.text}</div>
    </motion.div>
  )
}

export default function CaseDetailsPage() {
  const { caseId } = useParams()
  const { projects, updates, teams, session } = useAppState()
  const dispatch = useAppDispatch()

  const project = projects.find((p) => p.id === caseId) ?? projects[0]
  const company = COMPANIES.find((c) => c.id === project.companyId)

  const team = teams.find((t) => t.projectId === project.id)
  const isInTeam = team?.members?.some((m) => m.userId === session.userId)

  const feed = useMemo(() => updates.filter((u) => u.projectId === project.id), [updates, project.id])

  const [uType, setUType] = useState('brief')
  const [uTitle, setUTitle] = useState('')
  const [uText, setUText] = useState('')

  function addUpdate() {
    const update = {
      id: 'up_' + nanoid(6),
      projectId: project.id,
      at: new Date().toISOString().slice(0, 10),
      type: uType,
      title: uTitle.trim() || 'Обновление',
      text: uText.trim() || '—'
    }
    dispatch({ type: 'updates/create', update })
    setUTitle('')
    setUText('')
  }

  return (
    <div className="space-y-4">
      <SectionTitle
        title="Кейс"
        subtitle=""
        right={
          <Link to="/cases">
            <Button variant="ghost" size="sm">
              <ArrowLeft size={16} /> Назад
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/60">
                <Building2 size={14} className="opacity-70" /> {company?.name ?? 'Заказчик'} · {company?.tag}
              </div>
              <div className="mt-1 text-2xl font-black tracking-tight">{project.title}</div>
              <div className="mt-2 text-sm text-white/60">{project.short}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {(project.tags || []).map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
                <Pill className="border-white/10 text-white/80">{project.difficulty}</Pill>
              </div>
            </div>
            <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-right sm:block">
              <div className="text-xs font-semibold text-white/60 flex items-center gap-2 justify-end">
                <Calendar size={14} className="opacity-70" /> Дедлайн
              </div>
              <div className="mt-1 text-lg font-black">{project.deadline}</div>
              <div className="mt-3 text-xs font-semibold text-white/60 flex items-center gap-2 justify-end">
                <Target size={14} className="opacity-70" /> Баллы
              </div>
              <div className="mt-1 text-lg font-black text-neon-500">{project.points}</div>
            </div>
          </div>

          <Divider />

          <div className="mt-4">
            <div className="text-sm font-extrabold tracking-tight">Лента обновлений заказчика</div>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {feed.map((u) => (
                <UpdateCard key={u.id} u={u} />
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="text-sm font-extrabold tracking-tight">Добавить обновление (демо)</div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Select label="Тип" value={uType} onChange={(e) => setUType(e.target.value)}>
                  <option value="brief">brief</option>
                  <option value="file">file</option>
                  <option value="kpi">kpi</option>
                  <option value="note">note</option>
                </Select>
                <TextInput label="Заголовок" value={uTitle} onChange={(e) => setUTitle(e.target.value)} placeholder="Например: добавили KPI" />
              </div>
              <TextInput className="mt-3" label="Текст" value={uText} onChange={(e) => setUText(e.target.value)} placeholder="Что изменилось / что прикрепили" />
              <div className="mt-3 flex justify-end">
                <Button size="sm" onClick={addUpdate}><Plus size={16} /> Добавить</Button>
              </div>
              <div className="mt-2 text-xs text-white/50">В реальном проекте это добавляет заказчик. Здесь — демонстрация UI.</div>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="text-sm font-extrabold tracking-tight">Команда</div>
            <div className="mt-2 text-sm text-white/60">
              {team ? (
                <>
                  <div><span className="text-white/80">{team.name}</span> · {team.members.length} участников</div>
                  <div className="mt-1 text-xs text-white/50">Проект выполняется только командой. Назначьте роли и ведите бэклог.</div>
                </>
              ) : (
                <div>Пока нет команды для этого кейса. Создай её на странице “Команда”.</div>
              )}
            </div>
            <div className="mt-3">
              <Link to="/team">
                <Button variant="ghost" size="sm" className="w-full">Открыть управление командой</Button>
              </Link>
            </div>
          </Card>

          <Card>
            <div className="text-sm font-extrabold tracking-tight">Правила</div>
            <ul className="mt-2 space-y-2 text-sm text-white/60">
              <li>• Исполнитель не выполняет кейс в одиночку — нужна команда.</li>
              <li>• У каждого участника есть роль и зона ответственности.</li>
              <li>• Общий бэклог: можно назначать задачи друг другу.</li>
            </ul>
          </Card>
        </div>
      </div>

      {team ? (
        <KanbanBoard projectId={project.id} teamId={team.id} />
      ) : (
        <Card>
          <div className="text-sm font-extrabold">Канбан появится после создания команды</div>
          <div className="mt-2 text-sm text-white/60">
            Перейдите в “Команда” и создайте команду для этого кейса, после чего здесь будет доступен бэклог.
          </div>
          <div className="mt-3">
            <Link to="/team"><Button>Создать команду</Button></Link>
          </div>
        </Card>
      )}
    </div>
  )
}
