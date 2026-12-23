import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function ProgressBar({ steps, current }) {
  return (
    <div>
      <ol className="mb-3 flex justify-between gap-1">
        {steps.map((label, i) => (
          <li key={label} aria-current={i === current ? 'step' : undefined} className={`flex flex-col items-center gap-1 text-xs font-semibold ${i <= current ? 'text-violet-700 dark:text-violet-300' : 'muted'}`}>
            <span className={`grid size-8 place-items-center rounded-full ${i <= current ? 'bg-violet-600 text-white' : 'bg-slate-200 dark:bg-white/10'}`}>
              {i < current ? <Check className="size-4" /> : i + 1}
            </span>
            {label}
          </li>
        ))}
      </ol>
      <div className="h-2 overflow-hidden rounded-full bg-violet-100 dark:bg-white/10" role="progressbar" aria-label="Assessment progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1}>
        <motion.div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-sky-400" initial={false} animate={{ width: `${((current + 1) / steps.length) * 100}%` }} />
      </div>
    </div>
  )
}
