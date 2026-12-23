import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-violet-100 py-10 dark:border-white/10">
      <div className="container-x flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="muted">An educational estimate, not a medical diagnosis.</p>
        <div className="flex gap-4"><Link to="/about">About</Link><Link to="/history">History</Link><Link to="/assessment">Assessment</Link></div>
      </div>
    </footer>
  )
}
