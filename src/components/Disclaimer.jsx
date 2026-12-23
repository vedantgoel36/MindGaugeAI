import { Info } from 'lucide-react'

export const DISCLAIMER = 'This score is an AI-generated estimate based on the information provided. It is not a clinical diagnosis and should not replace professional mental health assessment.'

export default function Disclaimer() {
  return (
    <p className="flex gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-100">
      <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      {DISCLAIMER}
    </p>
  )
}
