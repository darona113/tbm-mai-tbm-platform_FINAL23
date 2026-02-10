import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'
import { Button, Card, Select, TextInput } from '../components/ui.jsx'
import { useAppDispatch, useAppState } from '../state/AppState.jsx'

export default function LoginPage({ redirectTo = '/' }) {
  const { users } = useAppState()
  const dispatch = useAppDispatch()

  const [mode, setMode] = useState('executor')
  const [userId, setUserId] = useState(users[0]?.id)
  const [pass, setPass] = useState('')

  const selected = useMemo(() => users.find((u) => u.id === userId), [users, userId])

  function login() {
    dispatch({ type: 'auth/login', userId })

    window.history.replaceState({}, '', redirectTo)
  }

  return (
    <div className="relative min-h-screen bg-ink text-white">
      <div className="bg-noise absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-52 h-[560px] w-[560px] rounded-full bg-violet-700/35 blur-[100px]" />
        <div className="absolute -right-56 top-10 h-[640px] w-[640px] rounded-full bg-neon-500/15 blur-[120px]" />
        <div className="absolute left-1/3 top-2/3 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1100px] items-center justify-center p-6">
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="text-neon-500" size={18} />
                <div className="text-sm font-extrabold tracking-tight">TBM · МАИ</div>
              </div>
              <div className="mt-3 text-3xl font-black leading-tight">
                Команды для <span className="text-neon-500">кейсов</span>
                <br />
                цифровой кафедры
              </div>
              <div className="mt-3 text-sm text-white/60">
                Кейсы от заказчиков, сбор команды, роли, задачи и прогресс.
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-bold text-white/70">Сильный UI/UX</div>
                  <div className="mt-1 text-xs text-white/60">Стекло + неон, анимации, кликабельность.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-bold text-white/70">Командная работа</div>
                  <div className="mt-1 text-xs text-white/60">Роли, задачи, прогресс, ответственность.</div>
                </div>
              </div>
            </motion.div>
          </div>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold tracking-tight">Вход</div>
                <div className="mt-1 text-sm text-white/60">Выбери режим и пользователя</div>
              </div>
              <div className="rounded-xl border border-neon-500/20 bg-white/5 px-3 py-2 text-xs font-bold text-white/70">
                TBM
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                className={
                  'focus-ring rounded-2xl border px-4 py-3 text-sm font-bold transition ' +
                  (mode === 'executor'
                    ? 'border-neon-500/40 bg-neon-500/10 text-neon-500'
                    : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10')
                }
                onClick={() => setMode('executor')}
              >
                Исполнитель
              </button>
              <button
                className={
                  'focus-ring rounded-2xl border px-4 py-3 text-sm font-bold transition ' +
                  (mode === 'customer'
                    ? 'border-neon-500/40 bg-neon-500/10 text-neon-500'
                    : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10')
                }
                onClick={() => setMode('customer')}
              >
                Заказчик
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <Select label="Пользователь" value={userId} onChange={(e) => setUserId(e.target.value)}>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} · {u.group}
                  </option>
                ))}
              </Select>
              <TextInput
                label="Пароль"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="Введите пароль"
              />
              <Button className="w-full" onClick={login}>
                Войти <ArrowRight size={18} />
              </Button>
            </div>

            {selected ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-xs font-bold text-white/70">Кто вы</div>
                <div className="mt-1 text-sm font-extrabold">{selected.name}</div>
                <div className="mt-1 text-xs text-white/60">{selected.bio}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span key={s} className="badge">{s}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </Card>
        </div>
      </div>
    </div>
  )
}
