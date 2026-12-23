import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'

const R = 88
const C = 2 * Math.PI * R

export default function ScoreGauge({ score }) {
  const shown = useCountUp(score)
  const fraction = Math.min(Math.max(score / 10, 0), 1)
  return (
    <div className="relative mx-auto aspect-square w-full max-w-72" role="img" aria-label={`Predicted score ${score.toFixed(2)} out of 10`}>
      <svg viewBox="0 0 200 200" className="size-full -rotate-90">
        <defs>
          <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3aed" /><stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r={R} fill="none" strokeWidth="14" className="stroke-violet-100 dark:stroke-white/10" />
        <motion.circle cx="100" cy="100" r={R} fill="none" stroke="url(#gauge)" strokeWidth="14" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - fraction) }} transition={{ duration: 1.4, ease: 'easeOut' }} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="text-6xl font-extrabold tabular-nums">{shown.toFixed(2)}</span>
        <span className="muted font-semibold">/ 10</span>
      </div>
    </div>
  )
}
