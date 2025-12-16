import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: React.ReactNode
  delay?: number
}

export function Reveal({ children, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
  const animate = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

