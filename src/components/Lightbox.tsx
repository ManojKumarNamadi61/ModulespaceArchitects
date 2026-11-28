import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export function Lightbox({ images, active, onClose, onChange }: { images: { src: string; alt: string }[]; active: number | null; onClose: () => void; onChange: (index: number) => void }) {
  useEffect(() => {
    if (active === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((active + 1) % images.length)
      if (event.key === 'ArrowLeft') onChange((active - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [active, images.length, onChange, onClose])

  return <AnimatePresence>{active !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Project gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><button className="lightbox-close" onClick={onClose} aria-label="Close gallery"><X size={19} /></button><div className="lightbox-count mono">{String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</div><button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); onChange((active - 1 + images.length) % images.length) }} aria-label="Previous image"><ArrowLeft size={21} /></button><motion.img key={images[active].src} src={images[active].src} alt={images[active].alt} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()} /><button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); onChange((active + 1) % images.length) }} aria-label="Next image"><ArrowRight size={21} /></button></motion.div>}</AnimatePresence>
}
