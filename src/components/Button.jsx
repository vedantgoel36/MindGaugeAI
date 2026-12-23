import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50',
  outline: 'border border-violet-200 bg-white/70 text-violet-800 hover:bg-violet-50 dark:border-white/15 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}

export default function Button({ to, variant = 'primary', className = '', ...props }) {
  const styles = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-95 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`
  return to ? <Link to={to} className={styles} {...props} /> : <button type="button" className={styles} {...props} />
}
