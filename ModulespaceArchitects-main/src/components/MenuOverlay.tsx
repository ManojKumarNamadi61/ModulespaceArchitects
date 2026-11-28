import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Instagram, Linkedin, Pin } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { CloseMenuButton } from './Header'

const links = [
  { number: '01', label: 'Home', to: '/' },
  { number: '02', label: 'My Works', to: '/works' },
  { number: '03', label: 'About', to: '/about' },
  { number: '04', label: 'Contact', to: '/contact' },
]

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hovered, setHovered] = useState(0)
  const overlayRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) window.setTimeout(() => overlayRef.current?.querySelector<HTMLElement>('button, a')?.focus(), 0)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && overlayRef.current) {
        const focusable = Array.from(overlayRef.current.querySelectorAll<HTMLElement>('button, a')).filter((item) => !item.hasAttribute('disabled'))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && <motion.div ref={overlayRef} className="menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="menu-overlay-backdrop" />
        <div className="menu-overlay-top"><Link to="/" className="brand-lockup header-light" onClick={onClose}><span className="brand-mark" aria-hidden="true" style={{ border: '1.5px solid currentColor', display: 'inline-block', height: 22, width: 22 }} /><span className="brand-name">Module Space <b>Architects</b></span></Link><CloseMenuButton onClick={onClose} /></div>
        <div className="menu-overlay-grid">
          <div className="menu-links">
            {links.map((link, index) => <Link key={link.to} to={link.to} onClick={onClose} onMouseEnter={() => setHovered(index)} onFocus={() => setHovered(index)} className={hovered === index ? 'hovered' : ''}><span className="mono">{link.number}</span><span>{link.label}</span><ArrowUpRight size={22} strokeWidth={1.3} /></Link>)}
          </div>
          <div className="menu-side">
            <motion.div className="menu-preview" key={projects[hovered % projects.length].slug} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}><img src={projects[hovered % projects.length].cover} alt={projects[hovered % projects.length].coverAlt} /><div><span className="mono">Featured project</span><strong>{projects[hovered % projects.length].name}</strong><span>{projects[hovered % projects.length].location || projects[hovered % projects.length].category}</span></div></motion.div>
            <div className="menu-contact-card"><span className="mono">Studio</span><p>Road No. 12<br />Banjara Hills, Hyderabad<br />Telangana 500034</p><a href="mailto:studio@modulespace.in">studio@modulespace.in <ArrowUpRight size={14} /></a></div>
          </div>
        </div>
        <div className="menu-overlay-bottom"><div className="socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest"><Pin size={16} /></a></div><Link to="/contact" onClick={onClose} className="button button-glass">Enquire <ArrowUpRight size={16} /></Link></div>
      </motion.div>}
    </AnimatePresence>
  )
}
