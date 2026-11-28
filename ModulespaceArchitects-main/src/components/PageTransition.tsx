import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="page-transition" initial="initial" animate="animate" exit="exit">
        <motion.div className="page-wipe" variants={{ initial: { scaleY: 1, transformOrigin: 'top' }, animate: { scaleY: 0, transformOrigin: 'top', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }, exit: { scaleY: 1, transformOrigin: 'bottom', transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] } } }} />
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
