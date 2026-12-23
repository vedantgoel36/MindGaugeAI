import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from './Button'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const links = [['Home', '/'], ['How It Works', '/#how-it-works'], ['Features', '/#features'], ['About', '/about'], ['Assessment History', '/history']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [location])

  const current = location.pathname + location.hash
  const items = links.map(([label, to]) => (
    <Link key={to} to={to} aria-current={current === to ? 'page' : undefined}
      className="rounded-full px-3 py-2 text-sm font-medium transition hover:text-violet-600 aria-[current=page]:bg-violet-100 aria-[current=page]:text-violet-700 dark:hover:text-violet-300 dark:aria-[current=page]:bg-violet-500/20 dark:aria-[current=page]:text-violet-200">
      {label}
    </Link>
  ))

  return (
    <header className={`sticky top-0 z-40 transition ${scrolled || open ? 'border-b border-violet-100 bg-white/75 backdrop-blur-lg dark:border-white/10 dark:bg-[#0e0d18]/80' : ''}`}>
      <nav className="container-x flex h-18 items-center justify-between gap-2" aria-label="Main">
        <Logo />
        <div className="hidden items-center lg:flex">{items}</div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="hidden sm:block"><Button to="/assessment">Start Assessment</Button></div>
          <button type="button" className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="container-x flex flex-col gap-1 pb-4 lg:hidden">
            {items}
            <Button to="/assessment" className="mt-2 sm:hidden">Start Assessment</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
