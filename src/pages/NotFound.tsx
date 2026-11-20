import { Link } from 'react-router-dom'
import { Button } from '../components/ui'

export function NotFound() {
  return <main className="not-found"><img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=85" alt="Architectural concrete corridor in soft light" /><div className="not-found-overlay" /><div className="not-found-card glass-surface"><span className="mono">404 · Quietly misplaced</span><h1>This page could not be found.</h1><p>The address may have changed, but the work is still here.</p><div><Button href="/">Home</Button><Link className="button button-glass" to="/works">My Works</Link></div></div></main>
}
