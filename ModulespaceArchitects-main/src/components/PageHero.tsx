import type { ReactNode } from 'react'

export function PageHero({ image, alt, label, title, description, children }: { image: string; alt: string; label: string; title: string; description: string; children?: ReactNode }) {
  return <section className="shared-page-hero">
    <img src={image} alt={alt} fetchPriority="high" />
    <div className="shared-page-hero-overlay" />
    <div className="container shared-page-hero-copy">
      <span className="mono">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </div>
  </section>
}
