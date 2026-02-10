import React, { useMemo, useState } from 'react'
import { nanoid } from 'nanoid'
import { motion } from 'framer-motion'
import { Users, Plus, Crown, Pencil, Wand2 } from 'lucide-react'
import { Button, Card, SectionTitle, Select, TextInput, Pill, Divider } from '../components/ui.jsx'
import { useAppDispatch, useAppState } from '../state/AppState.jsx'
import { ROLE_CATALOG } from '../data/mock.js'
import Modal from '../components/common/Modal.jsx'

function roleTitle(roleKey) {
  return ROLE_CATALOG.find((r) => r.key === roleKey)?.title ?? '—'
}

export default function TeamPage() {
  const { users, projects, teams, session } = useAppState()
  const dispatch = useAppDispatch()

  const myTeam = teams.find((t) => t.members.some((m) => m.userId === session.userId))
  const myProject = projects.find((p) => p.id === myTeam?.projectId) ?? projects[0]

  const [createOpen, setCreateOpen] = useState(false)
  const [teamName, setTeamName] = useState('')
  const [projectId, setProjectId] = useState(projects[0]?.id)

  const [renameOpen, setRenameOpen] = useState(false)
  const [newName, setNewName] = useState('')

  const freeUsers = useMemo(() => {
    if (!myTeam) return users
    const used = new Set(myTeam.members.map((m) => m.userId))
    return users.filter((u) => !used.has(u.id))
  }, [users, myTeam])

  const [addUserId, setAddUserId] = useState(freeUsers[0]?.id)
  const [addRoleKey, setAddRoleKey] = useState('frontend')

  function createTeam() {
    const team = {
      id: 't_' + nanoid(6),
      projectId,
      name: teamName.trim() || 'New Team',
      createdAt: new Date().toISOString().slice(0, 10),
      ownerId: session.userId,
      members: [{ userId: session.userId, roleKey: 'tl' }]
    }
    dispatch({ type: 'team/create', team })
    setCreateOpen(false)
  }

  function renameTeam() {
    if (!myTeam) return
    dispatch({ type: 'team/rename', teamId: myTeam.id, name: newName.trim() || myTeam.name })
    setRenameOpen(false)
  }

  function setRole(userId, roleKey) {
    if (!myTeam) return
    dispatch({ type: 'team/setRole', teamId: myTeam.id, userId, roleKey })
  }

  function addMember() {
    if (!myTeam || !addUserId) return
    dispatch({ type: 'team/addMember', teamId: myTeam.id, userId: addUserId, roleKey: addRoleKey })
  }

  function autoAssign() {
    if (!myTeam) return

    const picks = ['tl', 'techlead', 'pm', 'frontend', 'backend', 'uiux', 'qa', 'analyst', 'devops', 'data', 'content']
    myTeam.members.forEach((m, idx) => {
      const r = picks[idx % picks.length]
      dispatch({ type: 'team/setRole', teamId: myTeam.id, userId: m.userId, roleKey: r })
    })
  }

  return (
    <div className="space-y-4">
      <SectionTitle
        title="Команда"
        subtitle="Создай команду, назначь роли и распределяй ответственность."
        right={
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => dispatch({ type: 'demo/reset' })}>Сбросить демо</Button>
            {!myTeam ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}><Plus size={16} /> Создать команду</Button>
            ) : (
              <Button size="sm" onClick={autoAssign}><Wand2 size={16} /> Авто-роли</Button>
            )}
          </div>
        }
      />

      {!myTeam ? (
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-lg font-extrabold tracking-tight">Команды ещё нет</div>
              <div className="mt-2 text-sm text-white/60">
                В TBM кейс выполняется не в одиночку. Создай команду и назначь роли: тимлид, техлид, фронт, UI/UX и т.д.
              </div>
            </div>
            <Users size={22} className="opacity-70" />
          </div>
          <div className="mt-4">
            <Button onClick={() => setCreateOpen(true)}><Plus size={16} /> Создать команду</Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-white/60">Команда</div>
                <div className="mt-1 text-2xl font-black tracking-tight flex items-center gap-2">
                  {myTeam.name}
                  <button
                    className="focus-ring rounded-xl border border-white/10 bg-white/5 p-2 opacity-70 hover:opacity-100"
                    onClick={() => { setNewName(myTeam.name); setRenameOpen(true) }}
                    title="Переименовать"
                  >
                    <Pencil size={16} />
                  </button>
                </div>
                <div className="mt-2 text-sm text-white/60">
                  Проект: <span className="text-white/80 font-semibold">{myProject?.title}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-right">
                <div className="text-xs font-semibold text-white/60">Owner</div>
                <div className="mt-1 text-sm font-bold">{users.find((u) => u.id === myTeam.ownerId)?.name ?? '—'}</div>
                <div className="mt-1 text-xs text-white/50">создано: {myTeam.createdAt}</div>
              </div>
            </div>

            <Divider />

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {myTeam.members.map((m, idx) => {
                const u = users.find((x) => x.id === m.userId)
                const isOwner = m.userId === myTeam.ownerId
                return (
                  <motion.div
                    key={m.userId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="h-9 w-9 rounded-xl bg-neon-500/15 text-neon-500 grid place-items-center font-black">
                            {u?.name?.slice(0, 1) ?? '?'}
                          </div>
                          <div>
                            <div className="text-sm font-extrabold">{u?.name ?? '—'}</div>
                            <div className="text-xs text-white/60">{u?.group}</div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="text-xs font-semibold text-white/60">Роль</div>
                          <Select
                            value={m.roleKey}
                            onChange={(e) => setRole(m.userId, e.target.value)}
                            className="mt-1"
                          >
                            {ROLE_CATALOG.map((r) => (
                              <option key={r.key} value={r.key}>{r.title}</option>
                            ))}
                          </Select>
                        </div>
                      </div>

                      {isOwner ? (
                        <Pill className="text-[11px]"><Crown size={14} className="opacity-80" /> owner</Pill>
                      ) : (
                        <Pill className="text-[11px]">member</Pill>
                      )}
                    </div>

                    <div className="mt-3 text-xs text-white/55">
                      {ROLE_CATALOG.find((r) => r.key === m.roleKey)?.about}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </Card>

          <div className="space-y-3">
            <Card>
              <div className="text-sm font-extrabold tracking-tight">Добавить участника (демо)</div>
              <div className="mt-2 text-xs text-white/60">
                В реальной системе — приглашения. Здесь — добавление из списка.
              </div>
              <div className="mt-3 space-y-3">
                <Select value={addUserId} onChange={(e) => setAddUserId(e.target.value)}>
                  {freeUsers.length ? freeUsers.map((u) => (
                    <option key={u.id} value={u.id}>{u.name} · {u.group}</option>
                  )) : <option value="">Нет свободных участников</option>}
                </Select>
                <Select value={addRoleKey} onChange={(e) => setAddRoleKey(e.target.value)}>
                  {ROLE_CATALOG.map((r) => (
                    <option key={r.key} value={r.key}>{r.title}</option>
                  ))}
                </Select>
                <Button variant="ghost" size="sm" onClick={addMember} disabled={!freeUsers.length}>
                  <Plus size={16} /> Добавить
                </Button>
              </div>
            </Card>

            <Card>
              <div className="text-sm font-extrabold tracking-tight">Как оценивать вклад</div>
              <ul className="mt-2 space-y-2 text-sm text-white/60">
                <li>• задачи в done (кол-во и сложность)</li>
                <li>• качество: баги, ревью, документация</li>
                <li>• коммуникация: синки, решения, презентации</li>
              </ul>
            </Card>
          </div>
        </div>
      )}

      <Modal
        open={createOpen}
        title="Создать команду"
        onClose={() => setCreateOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setCreateOpen(false)}>Отмена</Button>
            <Button size="sm" onClick={createTeam}>Создать</Button>
          </div>
        }
      >
        <div className="space-y-3">
          <TextInput label="Название" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="Например: Neon Falcons" />
          <Select label="Кейс" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </Select>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
            После создания вы автоматически будете добавлены в команду как <span className="text-white/80 font-semibold">Team Lead</span>.
          </div>
        </div>
      </Modal>

      <Modal
        open={renameOpen}
        title="Переименовать команду"
        onClose={() => setRenameOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setRenameOpen(false)}>Отмена</Button>
            <Button size="sm" onClick={renameTeam}>Сохранить</Button>
          </div>
        }
      >
        <TextInput label="Новое название" value={newName} onChange={(e) => setNewName(e.target.value)} />
      </Modal>
    </div>
  )
}
