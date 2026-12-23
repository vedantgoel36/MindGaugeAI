import { AnimatePresence, motion } from 'framer-motion'
import { COUNTRIES, FIELDS } from '../utils/options'

export default function FormField({ name, value, error, onChange }) {
  const f = FIELDS[name]
  const id = `f-${name}`
  const described = `${id}-note`
  const common = { id, name, value, onChange: (e) => onChange(name, e.target.value), className: `field ${error ? '!border-rose-500' : ''}`, 'aria-invalid': !!error, 'aria-describedby': described }

  let control
  if (f.type === 'choice') {
    control = (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={described}>
        {f.options.map((option) => (
          <label key={option} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border px-3 py-2 text-center text-sm font-semibold transition has-focus-visible:ring-4 has-focus-visible:ring-violet-500/40 ${value === option ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-200 hover:border-violet-400 dark:border-white/15'}`}>
            <input type="radio" className="sr-only" name={name} value={option} checked={value === option} onChange={common.onChange} />
            {option}
          </label>
        ))}
      </div>
    )
  } else if (f.type === 'select') {
    control = (
      <select {...common}>
        <option value="">Select…</option>
        {f.options.map((o) => <option key={o}>{o}</option>)}
      </select>
    )
  } else if (f.type === 'country') {
    control = (
      <>
        <input {...common} type="text" list="countries" autoComplete="off" placeholder="Start typing…" />
        <datalist id="countries">{COUNTRIES.map((c) => <option key={c} value={c} />)}</datalist>
      </>
    )
  } else {
    control = <input {...common} type="number" inputMode={f.integer ? 'numeric' : 'decimal'} min={f.min} max={f.max} step={f.step} />
  }

  return (
    <div className={f.type === 'choice' ? 'sm:col-span-2' : ''}>
      <label id={`${id}-label`} htmlFor={f.type === 'choice' ? undefined : id} className="mb-2 block text-sm font-bold">{f.label}</label>
      {control}
      <div id={described} className="mt-1.5 text-xs">
        <AnimatePresence mode="wait">
          {error
            ? <motion.p key="error" role="alert" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="font-semibold text-rose-600 dark:text-rose-400">{error}</motion.p>
            : f.help && <p className="muted">{f.help}</p>}
        </AnimatePresence>
      </div>
    </div>
  )
}
