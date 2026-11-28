import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'

const fields = [
  ['name', 'Name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel'], ['site', 'Site location', 'text'],
]

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') ?? '')
    if (!data.get('name') || !email || !data.get('consent')) { setError('Please complete your name, email and consent before sending.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    setError(''); setLoading(true)
    window.setTimeout(() => { setLoading(false); setSubmitted(true) }, 750)
  }
  if (submitted) return <div className="form-success"><div className="success-icon"><Check size={22} /></div><span className="mono">Enquiry received</span><h3>Thank you for starting the conversation.</h3><p>We’ll review the details and be in touch within 24 hours.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={15} /></button></div>
  return <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
    <div className="form-heading"><span className="mono">Enquiry form</span><p>Tell us a little about what you are making. The first conversation is always exploratory.</p></div>
    <div className="field-grid">{fields.map(([name, label, type]) => <label className="field" key={name}><input name={name} type={type} placeholder=" " required={name === 'name' || name === 'email'} /><span>{label}{(name === 'name' || name === 'email') && ' *'}</span></label>)}</div>
    <div className="field-grid"><label className="field select-field"><select name="type" defaultValue=""><option value="" disabled>Project type</option><option>Residential</option><option>Commercial</option><option>Interiors</option><option>Institutional</option></select></label><label className="field select-field"><select name="budget" defaultValue=""><option value="" disabled>Budget range</option><option>₹25L – ₹50L</option><option>₹50L – ₹1Cr</option><option>₹1Cr +</option><option>To be discussed</option></select></label></div>
    <div className="field-grid"><label className="field select-field"><select name="timeline" defaultValue=""><option value="" disabled>Timeline</option><option>Within 6 months</option><option>6 – 12 months</option><option>12 months +</option><option>To be discussed</option></select></label><label className="field"><input name="scope" type="text" placeholder=" " /><span>Project scope</span></label></div>
    <label className="consent"><input type="checkbox" name="consent" /><span className="checkmark" /><span>I agree to be contacted about this enquiry.</span></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send enquiry'}<ArrowUpRight size={16} /></button>
  </form>
}
