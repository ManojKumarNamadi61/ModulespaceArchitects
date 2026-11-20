import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-grid-lines" />
    <div className="footer-top">
      <div className="footer-brand"><div className="brand-lockup header-light"><span className="brand-mark"><i /><i /></span><span className="brand-name">Module Space <b>Architects</b></span></div><p>Architecture, interiors and construction, designed as one.</p></div>
      <div className="footer-column"><span className="mono">Menu</span><Link to="/works">Projects <ArrowUpRight size={13} /></Link><Link to="/about">About <ArrowUpRight size={13} /></Link><Link to="/contact">Contact <ArrowUpRight size={13} /></Link></div>
      <div className="footer-column"><span className="mono">Studio</span><p>Road No. 12<br />Banjara Hills<br />Hyderabad 500034</p><a href="tel:+914040000000">+91 40 4000 0000</a><a href="mailto:studio@modulespace.in">studio@modulespace.in</a></div>
      <div className="footer-column"><span className="mono">Follow</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest <ArrowUpRight size={13} /></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={13} /></a></div>
    </div>
    <div className="footer-wordmark">Module Space Architects</div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Module Space Architects</span><span>CoA Reg. No. CA/2004/XXXXX</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
  </footer>
}
