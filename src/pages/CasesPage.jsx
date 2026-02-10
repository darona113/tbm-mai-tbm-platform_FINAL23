import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowUpRight, Building2 } from 'lucide-react'
import { Card, Pill, SectionTitle, TextInput, Select, Button } from '../components/ui.jsx'
import { useAppState } from '../state/AppState.jsx'
import { COMPANIES } from '../data/mock.js'

function difficultyPill(d) {
  if (d === 'Hard') return 'border-red-500/25 text-red-200'
  if (d === 'Medium') return 'border-neon-500/25 text-neon-500'
  return 'border-white/10 text-white/80'
}

export default function CasesPage() {
  const { projects } = useAppState()
  const [q, setQ] = useState('')
  const [difficulty, setDifficulty] = useState('all')

  const list = useMemo(() => {
    return projects
      .filter((p) => (difficulty === 'all' ? true : p.difficulty === difficulty))
      .filter((p) => {
        const t = (p.title + ' ' + p.short + ' ' + (p.tags || []).join(' ')).toLowerCase()
        return t.includes(q.toLowerCase())
      })
  }, [projects, q, difficulty])

  return (
    <div className="space-y-4">
      <SectionTitle
        title="Кейсы"
        subtitle="Проекты от заказчиков. Исполнитель не работает один — собирай команду и закрывай бэклог."
        right={
          <div className="flex gap-2">
            <div className="hidden sm:block">
              <TextInput
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Поиск по кейсам…"
              />
            </div>
            <Select className="min-w-[170px] whitespace-nowrap" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="all">Сложность: любая</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </Select>
          </div>
        }
      />

      <div className="sm:hidden">
        <TextInput
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск…"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {list.map((p) => {
          const company = COMPANIES.find((c) => c.id === p.companyId)
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="sheen">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white/60 flex items-center gap-2">
                      <Building2 size={14} className="opacity-70" /> {company?.name ?? 'Заказчик'}
                    </div>
                    <div className="mt-1 text-lg font-black tracking-tight">{p.title}</div>
                    <div className="mt-2 text-sm text-white/60">{p.short}</div>
                  </div>
                  <Pill className={difficultyPill(p.difficulty)}>{p.difficulty}</Pill>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(p.tags || []).map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-white/60">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="font-semibold text-white/70">Дедлайн</div>
                    <div className="mt-1">{p.deadline}</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="font-semibold text-white/70">Баллы</div>
                    <div className="mt-1">{p.points}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <Link to={`/cases/${p.id}`}>
                    <Button className="w-full">
                      Открыть кейс <ArrowUpRight size={16} />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
