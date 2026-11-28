import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from './ui'

export function Header({ onMenu }: { onMenu: () => void }) {
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      setPastHero(current > 70)
      if (current > lastScroll && current > 160) setHidden(true)
      else setHidden(false)
      setLastScroll(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScroll])

  const isHome = location.pathname === '/'
  const light = isHome && !pastHero
  const active = (path: string) => location.pathname.startsWith(path) && path !== '/' || location.pathname === path

  return (
    <header className={`site-header ${light ? 'header-light' : ''} ${hidden ? 'header-hidden' : ''}`}>
      <Link to="/" className="brand-lockup" aria-label="Module Space Architects home">
        <span className="brand-mark" aria-hidden="true" style={{ border: '1.5px solid currentColor', display: 'inline-block', height: 22, width: 22 }} />
        <span className="brand-name">Module Space <b>Architects</b></span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link className={active('/works') ? 'active' : ''} to="/works">Projects</Link>
        <Link className={active('/about') ? 'active' : ''} to="/about">About</Link>
        <Link className={active('/contact') ? 'active' : ''} to="/contact">Contact</Link>
      </nav>
      <div className="header-actions">
        <Link className="header-enquire" to="/contact">Enquire <span>↗</span></Link>
        <button className="menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={17} strokeWidth={1.5} /><span>Menu</span></button>
      </div>
    </header>
  )
}

export function CloseMenuButton({ onClick }: { onClick: () => void }) {
  return <button className="menu-button menu-close" onClick={onClick} aria-label="Close menu"><X size={17} strokeWidth={1.5} /><span>Close</span></button>
}
