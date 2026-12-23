import { BrainCircuit } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-extrabold whitespace-nowrap">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 text-white"><BrainCircuit className="size-5" aria-hidden="true" /></span>
      <span>MindGauge <span className="gradient-text">AI</span></span>
    </Link>
  )
}
