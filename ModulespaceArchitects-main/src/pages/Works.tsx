import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ProjectCard } from '../components/ProjectCard'
import { FilterDock } from '../components/FilterDock'
import { SpotlightHero } from '../components/SpotlightHero'
import { Button, Reveal, SectionLabel } from '../components/ui'
import type { Project } from '../data/projects'

const filters = ['All', 'Religious & Spiritual', 'Residential', 'Educational', 'Institutional', 'Sports & Recreation'] as const

type Filter = typeof filters[number]
type View = 'mosaic' | 'grid' | 'index'
export function Works() {
  const [filter, setFilter] = useState<Filter>('All')
  const [view, setView] = useState<View>('mosaic')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [visibleCount, setVisibleCount] = useState(10)
  const counts = useMemo(() => filters.reduce((result, item) => ({ ...result, [item]: item === 'All' ? projects.length : projects.filter((project) => project.category === item).length }), {} as Record<Filter, number>), [])
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    const result = projects.filter((project) => (filter === 'All' || project.category === filter) && (!query || `${project.name} ${project.location} ${project.category} ${project.summary} ${project.tags.join(' ')}`.toLowerCase().includes(query)))
    return sort === 'az' ? [...result].sort((a, b) => a.name.localeCompare(b.name)) : result
  }, [filter, search, sort])
  const visible = filtered.slice(0, visibleCount)
  const reset = () => { setFilter('All'); setSearch(''); setVisibleCount(10) }
  return <main className="page-main works-page">
    <SpotlightHero projects={projects} />
    <FilterDock filter={filter} setFilter={(value) => { setFilter(value); setVisibleCount(10) }} view={view} setView={setView} search={search} setSearch={setSearch} sort={sort} setSort={setSort} count={filtered.length} counts={counts} />
    <section id="works-archive" className="section works-archive"><Reveal><SectionLabel index="01" aside={<span className="mono">Archive Gallery · Completed Projects</span>}>The archive</SectionLabel></Reveal>
      {search || filter !== 'All' ? <div className="active-filter-chips"><span>{filter} ×</span>{search && <span>Search: {search} ×</span>}<button onClick={reset}>Clear all</button></div> : null}
      {filtered.length === 0 ? <EmptyState onReset={reset} /> : <AnimatePresence mode="popLayout" initial={false}><motion.div key={`${view}-${filter}-${search}-${sort}`} className={`works-gallery works-view-${view}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}>
        {visible.map((project, index) => view === 'index' ? <IndexRow key={project.slug} project={project} index={index} /> : <ProjectCard key={project.slug} project={project} index={index} className={view === 'mosaic' ? `mosaic-card mosaic-card-${index % 8}` : ''} />)}
      </motion.div></AnimatePresence>}
      <div className="works-end-state">{visible.length < filtered.length ? <Button variant="secondary" onClick={() => setVisibleCount((count) => count + 4)}>Load more</Button> : <span className="mono">Showing {filtered.length} of {projects.length} projects</span>}</div>
    </section>
    <section className="section works-cta"><div><span className="mono">A useful next step</span><h2>Have a project in mind?</h2><p>Tell us where you are in the process and we can help find the next clear decision.</p><div className="works-cta-actions"><Button href="/contact">Start a project</Button><a href="tel:+914040000000" className="button button-secondary">Call the studio <ArrowUpRight size={15} /></a></div></div><img src={projects[4].cover} alt={projects[4].coverAlt} loading="lazy" /></section>
  </main>
}

function IndexRow({ project, index }: { project: Project; index: number }) {
  return <Link to={`/works/${project.slug}`} className="archive-index-row"><span className="mono">{String(index + 1).padStart(2, '0')}</span><img src={project.cover} alt="" /><strong>{project.name}</strong><span className="archive-index-category">{project.category}</span><span className="archive-index-location">{project.location}</span><span className="mono">{project.year}</span><span className="mono archive-index-area">{project.area}</span><ArrowUpRight size={17} /></Link>
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return <div className="works-empty glass-surface"><span className="mono">No match</span><h2>No projects match your filters.</h2><p>Try clearing the search or return to the complete studio archive.</p><div><button className="button button-primary" onClick={onReset}>Clear filters</button><Link className="button button-secondary" to="/works">View all projects</Link></div></div>
}
