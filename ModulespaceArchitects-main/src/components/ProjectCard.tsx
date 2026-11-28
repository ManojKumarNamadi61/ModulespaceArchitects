import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export function ProjectCard({ project, className = '', index = 0 }: { project: Project; className?: string; index?: number }) {
  return <Link to={`/works/${project.slug}`} className={`project-card archive-project-card ${className}`}>
    <img src={project.cover} alt={project.coverAlt} loading="lazy" />
    <span className="archive-card-chip mono">{project.category}</span><span className="archive-card-index mono">{String(index + 1).padStart(2, '0')}</span>
    <div className="archive-card-caption"><div><h3>{project.name}</h3>{[project.location, project.year].filter(Boolean).length > 0 && <p>{[project.location, project.year].filter(Boolean).join(' · ')}</p>}<span className="archive-card-summary">{project.summary}</span><span className="archive-card-link">View project <ArrowUpRight size={14} /></span></div>{project.area && <span className="archive-card-area mono">{project.area}</span>}<span className="archive-card-arrow"><ArrowUpRight size={17} /></span></div>
  </Link>
}
