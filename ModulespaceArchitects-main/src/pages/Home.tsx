import { useEffect, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { featuredProjects, projects } from '../data/projects'
import { Button, Reveal, SectionLabel } from '../components/ui'

const disciplines = [
  ['01', 'Architectural Design', 'From first line to final threshold, we shape spaces with clarity.'],
  ['02', 'Interior Architecture', 'Material, light and joinery make a building feel like itself.'],
  ['03', 'Technical Engineering', 'The details, coordination and decisions that make intent buildable.'],
  ['04', '3D Visualization', 'A precise way to test atmosphere, proportion and possibility.'],
]

export function Home() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setSlide((current) => (current + 1) % featuredProjects.length), 6000)
    return () => window.clearInterval(id)
  }, [paused])
  const current = featuredProjects[slide]
  const selectedProjects = projects.slice(0, 10)
  const selectedProject = selectedProjects[selectedIndex]
  const moveSelected = (direction: number) => setSelectedIndex((index) => (index + direction + selectedProjects.length) % selectedProjects.length)
  const moveHero = (direction: number) => setSlide((index) => (index + direction + featuredProjects.length) % featuredProjects.length)
  const handleHeroKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') moveHero(-1)
    if (event.key === 'ArrowRight') moveHero(1)
  }
  const handleHeroTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStart === null) return
    const delta = event.changedTouches[0].clientX - touchStart
    if (Math.abs(delta) > 42) moveHero(delta < 0 ? 1 : -1)
    setTouchStart(null)
  }

  return <>
    <main className="home-page">
      <section className="hero hero-home" tabIndex={0} onKeyDown={handleHeroKeyDown} onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={handleHeroTouchEnd} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="hero-grid-lines" />
        <AnimatePresence mode="wait"><motion.img key={current.slug} className="hero-image" src={current.cover} alt={current.coverAlt} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }} /></AnimatePresence>
        <div className="hero-overlay" />
        <div className="hero-content"><span className="hero-eyebrow mono">Hyderabad · Est. 2004</span><h1>Architecture, interiors and construction, designed as one.</h1><p>We make thoughtful places for living, working and gathering — from first sketch to finished detail.</p><div className="hero-actions"><Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>View projects</Button><Button href="/contact" variant="glass">Start a project</Button></div></div>
        <div className="hero-project-card glass-surface"><div><span className="mono">Featured project</span><strong>{current.name}</strong><span>{[current.category, current.location, current.year].filter(Boolean).join(' · ')}</span></div><Link to={`/works/${current.slug}`} aria-label={`View ${current.name}`}><ArrowUpRight size={19} /></Link><div className="hero-slide-meta"><span className="mono">{String(slide + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}</span><div className="progress-bars">{featuredProjects.map((item, index) => <span key={item.slug} className={index === slide ? 'current' : ''} />)}</div></div></div>
      </section>

      <section id="about" className="section intro-section">
        <Reveal className="intro-label"><SectionLabel index="01">About Us</SectionLabel></Reveal>
        <Reveal className="intro-main" delay={0.05}><p className="display-copy">Architecture and interiors practice in Hyderabad. Since 2004, we have kept architecture, interiors and building coordination under one roof.</p></Reveal>
      </section>

      <section id="projects" className="section selected-works-section">
        <Reveal><SectionLabel index="02" aside={<Link className="text-link" to="/works">View all projects <ArrowUpRight size={15} /></Link>}>Selected Works</SectionLabel></Reveal>
        <Reveal className="selected-single-intro" delay={0.04}><div><span className="mono">A small archive of considered places</span><h2>One project.<br /><em>One point of view.</em></h2></div><p>Scroll through completed temples, residences, campuses and sports facilities, each shaped around the life it needs to hold.</p></Reveal>
        <div className="selected-single-scroll">
          <div className="selected-single-visual">
            <AnimatePresence mode="wait"><motion.img key={selectedProject.slug} src={selectedProject.cover} alt={selectedProject.coverAlt} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .55 }} /></AnimatePresence>
            <div className="selected-single-shade" />
            <div className="selected-single-top"><span className="mono">{String(selectedIndex + 1).padStart(2, '0')} / {String(selectedProjects.length).padStart(2, '0')}</span><span className="selected-single-chip">Selected work</span></div>
            <div className="selected-single-caption"><span className="mono">{[selectedProject.category, selectedProject.year].filter(Boolean).join(' · ')}</span><strong>{selectedProject.name}</strong>{selectedProject.location && <span>{selectedProject.location}</span>}</div>
          </div>
        <div className="selected-single-info" aria-live="polite" onKeyDown={(event) => { if (event.key === 'ArrowLeft') moveSelected(-1); if (event.key === 'ArrowRight') moveSelected(1) }}>
            <div className="selected-single-info-top"><span className="mono">Project note</span><span className="mono">{selectedProject.area || selectedProject.category}</span></div>
            <AnimatePresence mode="wait" initial={false}><motion.div key={selectedProject.slug} className="selected-single-copy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3, ease: 'easeOut' }}><h3>{selectedProject.summary}</h3><p>{selectedProject.approach}</p><Link to={`/works/${selectedProject.slug}`} className="button button-secondary">View project <ArrowUpRight size={15} /></Link></motion.div></AnimatePresence>
            <div className="selected-single-controls"><button onClick={() => moveSelected(-1)} aria-label="Previous selected project"><ArrowLeft size={17} /></button><div className="selected-single-progress">{selectedProjects.map((project, index) => <button key={project.slug} onClick={() => setSelectedIndex(index)} className={index === selectedIndex ? 'active' : ''} aria-label={`Show ${project.name}`} />)}</div><button onClick={() => moveSelected(1)} aria-label="Next selected project"><ArrowRight size={17} /></button></div>
            <div className="selected-single-index">{selectedProjects.map((project, index) => <button key={project.slug} onClick={() => setSelectedIndex(index)} className={index === selectedIndex ? 'active' : ''}><span className="mono">{String(index + 1).padStart(2, '0')}</span><span>{project.name}</span><span className="mono">{project.year}</span></button>)}</div>
          </div>
        </div>
      </section>

      <section className="section about-story-section"><div className="about-story-image"><img src={projects[0].gallery[0].src} alt={projects[0].gallery[0].alt} loading="lazy" /></div><div className="about-story-copy"><span className="section-label">The Studio</span><p>We work across architecture, interiors and construction coordination, keeping the idea close to the details that make it real.</p><Link className="text-link" to="/about">Meet the team <ArrowUpRight size={15} /></Link></div></section>

      <section className="section approach-section"><Reveal><SectionLabel index="02">How We Work</SectionLabel><h2>Good work begins with a good question.</h2></Reveal><div className="process-track"><div className="process-line" />{[['01', 'Brief', 'Listen first. Understand the place, the people and what the project needs to become.'], ['02', 'Concept', 'Make a clear move, then test it against light, use, budget and time.'], ['03', 'Detail', 'Coordinate the parts until the idea can hold its own in the real world.'], ['04', 'Build', 'Stay close to the site and keep the conversation moving through completion.']].map(([number, title, copy]) => <div className="process-step" key={title}><div className="process-node"><span className="mono">{number}</span></div><div className="process-card"><h3>{title}</h3><p>{copy}</p></div></div>)}</div></section>

      <section id="skills" className="section disciplines-section"><Reveal><SectionLabel index="03">Skills &amp; Disciplines</SectionLabel><h2>Four disciplines, one studio.</h2></Reveal><div className="discipline-grid">{disciplines.map(([number, title, copy]) => <Link to="/about" className="discipline-card" key={title}><span className="mono">{number}</span><span className="discipline-line" /><h3>{title}</h3><p>{copy}</p><span className="text-link">Learn more <ArrowUpRight size={15} /></span></Link>)}</div><div className="tools-row"><span className="mono">Tools &amp; software</span><div>{['AutoCAD', 'Revit', 'SketchUp', 'Lumion', 'Photoshop'].map((tool) => <span key={tool}>{tool}</span>)}</div></div></section>

      <section id="contact" className="section start-project-section"><div className="start-project-copy"><SectionLabel index="04">Start a Project</SectionLabel><h2>Have a site<br />or an idea?</h2><p>Tell us where you are in the process. We can help you find the next useful decision.</p><div className="contact-quick"><a href="tel:+914040000000">+91 40 4000 0000</a><a href="mailto:studio@modulespace.in">studio@modulespace.in</a></div><Button href="/contact">Start a project</Button></div><div className="start-project-image"><img src={projects[3].gallery[0].src} alt={projects[3].gallery[0].alt} loading="lazy" /><div className="glass-surface response-card"><span className="mono">Studio response</span><strong>Typical response within 24 hours</strong></div></div></section>
    </main>
  </>
}
