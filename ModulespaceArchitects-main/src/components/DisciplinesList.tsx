import { ArrowUpRight } from 'lucide-react'
import { disciplines } from '../config'

export function DisciplinesList() {
  return <div className="disciplines-list">
    {disciplines.map((item) => <details className="discipline-row" key={item.number}><summary><span className="discipline-number mono">{item.number}</span><span className="discipline-title">{item.title}</span><ArrowUpRight size={18} /></summary><p>{item.description}</p></details>)}
  </div>
}
