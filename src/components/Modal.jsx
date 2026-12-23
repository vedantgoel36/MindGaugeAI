import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Native <dialog> provides focus trapping and Escape handling.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,30rem)] rounded-3xl bg-transparent p-0 backdrop:bg-slate-950/60">
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-white p-6 text-slate-800 dark:bg-[#1a1829] dark:text-slate-100">
        <h2 className="mb-4 text-xl font-bold">{title}</h2>
        {children}
      </motion.div>
    </dialog>
  )
}
