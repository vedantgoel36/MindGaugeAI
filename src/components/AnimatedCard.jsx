import { motion } from 'framer-motion'

export default function AnimatedCard({ children, className = '', delay = 0, hover = false }) {
  return (
    <motion.div
      className={`card ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6 } : undefined}
    >
      {children}
    </motion.div>
  )
}
