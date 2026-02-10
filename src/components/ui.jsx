import React from 'react'
import clsx from 'clsx'
import { motion } from 'framer-motion'

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) {
  const base =
    'focus-ring inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.98]'
  const sizes = {
    sm: 'text-xs px-3 py-2',
    md: 'text-sm px-4 py-2.5',
    lg: 'text-base px-5 py-3'
  }
  const variants = {
    primary:
      'bg-neon-500 text-ink shadow-glow hover:brightness-110',
    ghost:
      'bg-white/5 text-white border border-white/10 hover:border-neon-500/40 hover:bg-white/10',
    danger:
      'bg-red-500/90 text-white hover:brightness-110'
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function Card({ children, className }) {
  return (
    <div className={clsx('glass rounded-2xl p-4 shadow-card', className)}>{children}</div>
  )
}

export function Pill({ children, className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border border-neon-500/20 bg-white/5 px-3 py-1 text-xs text-white/90',
        className
      )}
    >
      {children}
    </span>
  )
}

export function SectionTitle({ title, subtitle, right }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <div className="text-xl font-bold tracking-tight">{title}</div>
        {subtitle ? <div className="mt-1 text-sm text-white/60">{subtitle}</div> : null}
      </div>
      {right}
    </div>
  )
}

export function TextInput({ label, ...props }) {
  return (
    <label className="block">
      {label ? <div className="mb-2 text-xs font-semibold text-white/70">{label}</div> : null}
      <input
        {...props}
        className={clsx(
          'focus-ring w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40',
          props.className
        )}
      />
    </label>
  )
}

export function Select({ label, children, ...props }) {
  return (
    <label className="block">
      {label ? <div className="mb-2 text-xs font-semibold text-white/70">{label}</div> : null}
      <select
        {...props}
        className={clsx(
          'focus-ring w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white',
          props.className
        )}
      >
        {children}
      </select>
    </label>
  )
}

export function Divider() {
  return <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
}
