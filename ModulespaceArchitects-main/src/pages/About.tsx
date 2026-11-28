import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { Button, Reveal, SectionLabel } from '../components/ui'

const approach = [['01', 'Understand the Brief', 'Before we draw, we listen. The best first move is usually a sharper question.'], ['02', 'Respond to Context', 'Climate, culture, material and memory all have a place in the way we work.'], ['03', 'Coordinate the Details', 'We keep the idea close to the decisions that make it real, useful and lasting.']]
const team = [
  ['Aditi Rao', 'Founding Principal', 'B.Arch, SPA Delhi', 'Leads the studio’s design direction and client conversations.', 'photo-1551836022-d5d88e9218df'],
  ['Vivek Menon', 'Principal Architect', 'B.Arch, CEPT University', 'Works across detail, delivery and the life of a building.', 'photo-1560250097-0b93528c311a'],
  ['Nisha Varma', 'Interior Architect', 'B.Des, NID Ahmedabad', 'Builds the material worlds that let architecture feel lived in.', 'photo-1573496359142-b8d87734a5a2'],
]
const disciplines = ['Architectural Design', 'Interior Architecture', 'Technical Engineering', '3D Visualization', 'Documentation', 'Quantity Surveying']

export function About() {
  return <main className="page-main about-page">
    <section className="page-hero page-hero-about"><img src={projects[9].cover} alt={projects[9].coverAlt} /><div className="page-hero-overlay" /><div className="page-hero-copy"><span className="mono">(About)</span><h1>A practice built on listening.</h1><p>We bring architecture, interiors and the making of a building into one considered conversation.</p></div></section>
    <section className="section story-section-page"><Reveal><SectionLabel index="01">Our Story</SectionLabel></Reveal><div className="story-columns"><div><p className="display-copy">Module Space Architects began in Hyderabad in 2004 with a simple belief: good work comes from staying close to the questions.</p></div><div><p>Today, the studio works across homes, workplaces, interiors and civic spaces. Our team moves between the scale of a room and the scale of a site without losing the thread that connects them.</p><p>We are interested in the useful beauty of a well-made place — the way a threshold holds shade, how a hand finds a railing, how a room changes when the afternoon moves across it.</p></div></div><div className="wide-image"><img src={projects[0].gallery[2].src} alt={projects[0].gallery[2].alt} loading="lazy" /></div></section>
    <section className="section pull-quote"><p>“A good building does not ask to be admired first. It asks to be lived in well.”</p><span className="mono">— Module Space, in practice</span></section>
    <section className="section milestones-section"><Reveal><SectionLabel index="02">Milestones</SectionLabel></Reveal><div className="milestone-list">{[['2004', 'The studio is founded in Hyderabad.'], ['2010', 'Architecture and interiors begin working side by side.'], ['2017', 'The team takes on larger coordination and delivery roles.'], ['2024', 'A quieter, more connected way of working — still grounded in the same questions.']].map(([year, text]) => <div className="milestone" key={year}><span className="mono">{year}</span><div className="milestone-dot" /><p>{text}</p></div>)}</div></section>
    <section className="section approach-section"><Reveal><SectionLabel index="03">Our Approach</SectionLabel></Reveal><div className="approach-grid">{approach.map(([number, title, copy]) => <article className="approach-card" key={title}><span className="mono">{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="section team-section"><Reveal><SectionLabel index="04">The Team</SectionLabel></Reveal><div className="team-grid">{team.map(([name, role, qualification, bio, image]) => <article className="team-card" key={name}><div className="team-photo"><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=80`} alt={`${name}, ${role}`} loading="lazy" /></div><div className="team-meta"><h3>{name}</h3><span>{role}</span><span className="mono">{qualification}</span><p>{bio}</p></div></article>)}</div></section>
    <section className="section compact-disciplines"><Reveal><SectionLabel index="05">Disciplines</SectionLabel></Reveal><div className="compact-discipline-grid">{disciplines.map((item, index) => <div key={item}><span className="mono">{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><ArrowUpRight size={16} /></div>)}</div></section>
    <section className="section about-closing"><div><span className="mono">A conversation can start anywhere.</span><h2>Let’s make the first decision together.</h2><Button href="/contact">Start a project</Button></div><Link to="/works" className="about-closing-image"><img src={projects[1].cover} alt={projects[1].coverAlt} loading="lazy" /><span>See our work <ArrowUpRight size={16} /></span></Link></section>
  </main>
}
