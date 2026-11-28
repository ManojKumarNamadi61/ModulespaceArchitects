import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { projects } from '../data/projects'
import { EnquiryForm } from '../components/EnquiryForm'
import { Reveal } from '../components/ui'

export function Contact() {
  return <main className="page-main contact-page">
    <section className="page-hero page-hero-contact"><img src={projects[7].cover} alt={projects[7].coverAlt} /><div className="page-hero-overlay" /><div className="page-hero-copy"><span className="mono">(Contact)</span><h1>Start a conversation.</h1><p>Have a site, an idea or a question about what comes next? We would like to hear it.</p></div></section>
    <section className="section contact-layout"><div className="contact-info"><Reveal><div className="contact-card"><MapPin size={17} /><div><span className="mono">Studio</span><p>Road No. 12<br />Banjara Hills<br />Hyderabad, Telangana 500034</p></div></div></Reveal><Reveal delay={0.05}><div className="contact-card"><Phone size={17} /><div><span className="mono">Phone</span><a href="tel:+914040000000">+91 40 4000 0000</a></div></div></Reveal><Reveal delay={0.1}><div className="contact-card"><Mail size={17} /><div><span className="mono">Email</span><a href="mailto:studio@modulespace.in">studio@modulespace.in</a></div></div></Reveal><Reveal delay={0.15}><div className="contact-card"><Clock3 size={17} /><div><span className="mono">Hours</span><p>Mon – Fri · 09:30 – 18:30<br />Sat · 10:00 – 14:00 by appointment<br />Sun · Closed</p></div></div></Reveal><div className="map-card"><iframe title="Module Space Architects studio map" src="https://www.google.com/maps?q=Road+No.+12,+Banjara+Hills,+Hyderabad&output=embed" loading="lazy" /><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Road+No.+12+Banjara+Hills+Hyderabad" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={15} /></a></div></div><div className="contact-form-wrap"><EnquiryForm /></div></section>
  </main>
}
