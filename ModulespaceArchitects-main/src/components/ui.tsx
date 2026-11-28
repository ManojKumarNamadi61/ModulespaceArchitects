import type { ReactNode } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'glass'
  className?: string
  type?: 'button' | 'submit'
}) {
  const classes = `button button-${variant} ${className}`
  if (href) {
    if (href.startsWith('/')) return <Link className={classes} to={href}>{children}<ArrowUpRight size={16} strokeWidth={1.5} /></Link>
    return <a className={classes} href={href}>{children}<ArrowUpRight size={16} strokeWidth={1.5} /></a>
  }
  return <button className={classes} onClick={onClick} type={type}>{children}<ArrowUpRight size={16} strokeWidth={1.5} /></button>
}

export function SectionLabel({ index, children, aside }: { index: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="section-label-row">
      <div className="section-label">({index}) {children}</div>
      {aside}
    </div>
  )
}

export function StatCard({ value, label }: { value: string; label: string }) {
  return <div className="stat-card"><strong>{value}</strong><span>{label}</span></div>
}

export function Accordion({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="accordion" open={open}>
      <summary>{title}<ChevronDown size={16} strokeWidth={1.4} /></summary>
      <div className="accordion-content">{children}</div>
    </details>
  )
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  )
}
