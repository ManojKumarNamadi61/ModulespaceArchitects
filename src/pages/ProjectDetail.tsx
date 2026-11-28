import { useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { Lightbox } from '../components/Lightbox'
import { Accordion, Button, Reveal } from '../components/ui'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const [active, setActive] = useState<number | null>(null)
  if (!project) return <main className="not-found-inline"><span className="mono">Project not found</span><h1>That project has moved on.</h1><Button href="/works">Back to works</Button></main>
  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[(currentIndex - 1 + projects.length) % projects.length]
  const next = projects[(currentIndex + 1) % projects.length]
  return <main className="project-detail">
    <section className="detail-hero"><img src={project.cover} alt={project.coverAlt} /><div className="detail-hero-overlay" /><Link className="back-to-works glass-surface" to="/works"><ArrowLeft size={15} /> Back to all works</Link><div className="detail-hero-copy"><span className="mono">{project.category} · {project.year}</span><h1>{project.name}</h1><p>{project.location}</p></div></section>
    <section className="section detail-body"><aside className="detail-aside"><div className="detail-info-card"><div className="detail-info-list">{[['Category', project.category], ['Location', project.location], ['Area', project.area], ['Year', project.year], ['Status', project.status], ['Scope', project.scope]].map(([label, value]) => <div key={label}><span className="mono">{label}</span><strong>{value}</strong></div>)}</div><Button href="/contact">Discuss a similar project</Button></div></aside><div className="detail-story"><Reveal><div className="story-section"><span className="mono">The Brief</span><h2>{project.summary}</h2><p>{project.brief}</p></div></Reveal><Reveal delay={0.05}><div className="story-section"><span className="mono">The Approach</span><h2>Designing the conditions for everyday life.</h2><p>{project.approach}</p></div></Reveal><Reveal delay={0.1}><div className="story-section"><span className="mono">The Result</span><h2>A place with a clear sense of its own rhythm.</h2><p>{project.result}</p></div></Reveal>
      <div className="detail-gallery">{project.gallery.map((item, index) => <motion.button key={item.src} className={`gallery-image gallery-${index % 4 === 0 ? 'wide' : 'half'}`} onClick={() => setActive(index)} whileHover={{ y: -2 }}><img src={item.src} alt={item.alt} loading="lazy" /><span className="gallery-index mono">{String(index + 1).padStart(2, '0')}</span></motion.button>)}</div>
      {project.drawings && <div className="drawings-row"><div className="drawings-heading"><span className="mono">Drawings</span><p>Some of the quiet decisions behind the finished work.</p></div>{project.drawings.map((drawing) => <div className="drawing-card" key={drawing.label}><img src={drawing.src} alt={drawing.alt} loading="lazy" /><span>{drawing.label}</span></div>)}</div>}
      <div className="detail-accordions"><Accordion title="Material palette"><p>Warm mineral surfaces, natural timber, brushed metal and soft textiles chosen to age with use.</p></Accordion><Accordion title="Project coordination"><p>Architecture, interiors and building coordination stay in dialogue from concept through completion.</p></Accordion></div>
    </div></section>
    <section className="next-projects"><Link to={`/works/${previous.slug}`} className="next-project-card"><img src={previous.cover} alt={previous.coverAlt} /><span className="mono">Previous project</span><strong>{previous.name} <ArrowUpRight size={18} /></strong></Link><Link to={`/works/${next.slug}`} className="next-project-card"><img src={next.cover} alt={next.coverAlt} /><span className="mono">Next project</span><strong>{next.name} <ArrowUpRight size={18} /></strong></Link></section>
    <Lightbox images={project.gallery} active={active} onClose={() => setActive(null)} onChange={setActive} />
  </main>
}
