import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, FolderKanban, Users, LineChart, Sparkles, LogOut, Bell, Settings } from 'lucide-react'
import { useAppDispatch, useAppState } from '../state/AppState.jsx'
import { Button } from './ui.jsx'
import { initials, formatDate } from '../utils/text.js'

function NavItem({ to, icon: Icon, label, compact = false }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition',
          isActive ? 'bg-white/8 border border-neon-500/25 shadow-glow' : 'hover:bg-white/5',
          compact ? 'justify-center px-3' : ''
        ].join(' ')
      }
    >
      <Icon size={18} className="opacity-80 group-hover:opacity-100" />
      {compact ? null : <span className="opacity-90 group-hover:opacity-100">{label}</span>}
    </NavLink>
  )
}

export default function AppShell({ children }) {
  const { session, users, notifications } = useAppState()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const me = users.find((u) => u.id === session.userId) ?? users[0]

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <div className="bg-noise absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-700/35 blur-[90px]" />
        <div className="absolute -right-48 top-20 h-[520px] w-[520px] rounded-full bg-neon-500/15 blur-[110px]" />
        <div className="absolute left-1/3 top-2/3 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1400px] gap-6 p-4 sm:p-6 lg:p-8 lg:p-8">
        <aside className="hidden w-72 shrink-0 flex-col gap-4 sm:flex">
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-neon-500" />
                  <div className="text-sm font-extrabold tracking-tight">TBM</div>
                </div>
                <div className="mt-1 text-xs text-white/60">Цифровая кафедра МАИ · Team-building</div>
              </div>
              <div className="h-10 w-10 rounded-xl bg-white/5" />
            </div>
          </div>

          <nav className="glass rounded-2xl p-3">
            <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-widest text-white/50">Навигация</div>
            <div className="space-y-1">
              <NavItem to="/" icon={LayoutDashboard} label="Дашборд" />
              <NavItem to="/cases" icon={FolderKanban} label="Кейсы" />
              <NavItem to="/team" icon={Users} label="Команда" />
              <NavItem to="/analytics" icon={LineChart} label="Аналитика" />
            </div>
          </nav>

          <div className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold">Быстрые действия</div>
              <Settings size={16} className="opacity-70" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate('/cases/p1')}>Открыть кейс</Button>
              <Button variant="ghost" size="sm" onClick={() => navigate('/team')}>Создать роль</Button>
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs font-semibold text-white/70">Совет</div>
              <div className="mt-1 text-xs text-white/60">
                Роли лучше назначать по ответственности: кто принимает решения, кто закрывает качество, кто ведёт коммуникации.
              </div>
            </div>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="glass flex items-center justify-between rounded-2xl p-3">
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-neon-500/20 bg-white/5 px-3 py-2 text-xs font-bold text-white/70">
                TBM
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="focus-ring relative rounded-xl border border-white/10 bg-white/5 p-2"
                  title="Уведомления"
                >
                  <Bell size={18} className="opacity-85" />
                  {notifications?.length ? (
                    <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-neon-500 px-1 text-[10px] font-extrabold text-ink">
                      {Math.min(9, notifications.length)}
                    </span>
                  ) : null}
                </motion.button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neon-500/15 text-xs font-extrabold text-neon-500">
                  {initials(me?.name)}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-bold leading-4">{me?.name}</div>
                  <div className="mt-0.5 text-xs text-white/60">{me?.faculty}</div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="!px-3 !py-2"
                  onClick={() => dispatch({ type: 'auth/logout' })}
                  title="Выйти"
                >
                  <LogOut size={16} />
                </Button>
              </div>
            </div>
          </div>

          <div className="min-h-[calc(100vh-140px)] pb-20">{children}</div>

          <nav className="glass fixed bottom-3 left-3 right-3 z-50 flex items-center justify-around rounded-2xl p-2 sm:hidden">
            <NavItem to="/" icon={LayoutDashboard} label="Дашборд" />
            <NavItem to="/cases" icon={FolderKanban} label="Кейсы" />
            <NavItem to="/team" icon={Users} label="Команда" />
            <NavItem to="/analytics" icon={LineChart} label="Аналитика" />
          </nav>
        </main>
      </div>
    </div>
  )
}

export function NotificationList() {
  const { notifications } = useAppState()
  return (
    <div className="space-y-2">
      {notifications.map((n) => (
        <div key={n.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="text-[11px] font-semibold text-white/60">{formatDate(n.at)}</div>
          <div className="mt-1 text-sm">{n.text}</div>
        </div>
      ))}
    </div>
  )
}
