import { useEffect, useState, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export function SpotlightHero({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const items = projects
  const current = items[index]
  const move = (direction: number) => setIndex((value) => (value + direction + items.length) % items.length)
  useEffect(() => {
    const timer = window.setInterval(() => move(1), 5000)
    return () => window.clearInterval(timer)
  }, [items.length])
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStart === null) return
    const delta = event.changedTouches[0].clientX - touchStart
    if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
    setTouchStart(null)
  }
  return <section className="works-spotlight" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={onTouchEnd}>
    <div className="works-spotlight-copy"><span className="mono">(Projects)</span><h1>Selected and recent work.</h1><p>Places made with clarity, care and close attention to how they will be lived.</p><div className="spotlight-stats"><span><strong>10</strong><small>Projects</small></span><span><strong>20+</strong><small>Years</small></span><span><strong>05</strong><small>Typologies</small></span></div><button className="spotlight-scroll mono" onClick={() => document.getElementById('works-archive')?.scrollIntoView({ behavior: 'smooth' })}>Scroll to explore <ArrowDownSmall /></button></div>
    <div className="works-spotlight-media"><AnimatePresence mode="wait"><motion.img key={current.slug} src={current.cover} alt={current.coverAlt} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .55 }} /></AnimatePresence><div className="spotlight-gradient" /><div className="spotlight-caption glass-surface"><span className="spotlight-chip mono">{current.category}</span><strong>{current.name}</strong><span>{[current.location, current.year].filter(Boolean).join(' · ') || current.summary}</span><Link to={`/works/${current.slug}`} aria-label={`View ${current.name}`}><ArrowUpRight size={18} /></Link></div><div className="spotlight-counter"><span className="mono">{String(index + 1).padStart(2, '0')} / 10</span><div>{items.map((item, itemIndex) => <button key={item.slug} aria-label={`Show ${item.name}`} className={itemIndex === index ? 'active' : ''} onClick={() => setIndex(itemIndex)} />)}</div></div><div className="spotlight-arrows"><button onClick={() => move(-1)} aria-label="Previous spotlight project"><ArrowLeft size={16} /></button><button onClick={() => move(1)} aria-label="Next spotlight project"><ArrowRight size={16} /></button></div></div>
  </section>
}

function ArrowDownSmall() { return <span aria-hidden="true" className="arrow-down-small">↓</span> }
