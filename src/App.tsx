import { useState, useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { MenuOverlay } from './components/MenuOverlay'
import { PageTransition } from './components/PageTransition'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Works } from './pages/Works'
import { ProjectDetail } from './pages/ProjectDetail'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppFrame() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <ScrollToTop />
    <Header onMenu={() => setMenuOpen(true)} />
    <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<Works />} />
        <Route path="/works/:slug" element={<ProjectDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
    <Footer />
  </>
}

export function App() { return <HashRouter><AppFrame /></HashRouter> }
