import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { ArrowLeft, ArrowRight, Loader2, Pencil, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import FormField from '../components/FormField'
import ProgressBar from '../components/ProgressBar'
import { predictScore } from '../services/api'
import { display, EMPTY_FORM, FIELDS, STEPS } from '../utils/options'
import { saveAssessment } from '../utils/storage'
import { validate, validateField } from '../utils/validation'

const REVIEW = STEPS.length

export default function Assessment() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const busy = useRef(false) // blocks double submits before re-render
  const alive = useRef(true)
  const movedAt = useRef(0) // a double click on Next must not submit the review step
  const navigate = useNavigate()

  // Don't redirect someone who left the page while the request was running.
  const track = (node) => { alive.current = !!node }

  const change = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    setApiError('')
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value) }))
  }

  const goTo = (n) => { movedAt.current = Date.now(); setStep(n); window.scrollTo({ top: 0 }) }

  const next = (event) => {
    event.preventDefault()
    if (step === REVIEW) return Date.now() - movedAt.current > 500 ? submit() : undefined
    const found = validate(values, STEPS[step].fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      toast.error('Please check the highlighted fields.', { id: 'validation' })
      document.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    goTo(step + 1)
  }

  async function submit() {
    if (busy.current) return
    busy.current = true
    setLoading(true)
    setApiError('')
    try {
      const { score, payload } = await predictScore(values)
      const result = { score, payload, date: new Date().toISOString() }
      if (!saveAssessment(result)) toast.error('Your result could not be saved to history.')
      toast.success('Prediction received.')
      if (alive.current) navigate('/results', { state: result })
    } catch (error) {
      setApiError(error.message)
      toast.error(error.message, { id: 'api' })
    } finally {
      busy.current = false
      setLoading(false)
    }
  }

  return (
    <div ref={track} className="container-x !max-w-2xl py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Your assessment</h1>
      <ProgressBar steps={[...STEPS.map((s) => s.title), 'Review']} current={step} />
      <form noValidate onSubmit={next} className="card mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.fieldset key={step} disabled={loading} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className="min-w-0">
            <h2 className="mb-5 text-xl font-bold">{step === REVIEW ? 'Review your answers' : STEPS[step].heading}</h2>
            {step < REVIEW ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {STEPS[step].fields.map((name) => <FormField key={name} name={name} value={values[name]} error={errors[name]} onChange={change} />)}
              </div>
            ) : (
              <div className="space-y-5">
                {STEPS.map((s, i) => (
                  <section key={s.title}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">{s.heading}</h3>
                      <button type="button" onClick={() => goTo(i)} className="flex min-h-11 items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-300"><Pencil className="size-4" />Edit</button>
                    </div>
                    <dl className="divide-y divide-violet-100 text-sm dark:divide-white/10">
                      {s.fields.map((name) => (
                        <div key={name} className="flex justify-between gap-4 py-2">
                          <dt className="muted">{FIELDS[name].label}</dt>
                          <dd className="text-right font-semibold break-all">{display(name, values[name])}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>

        {apiError && <p role="alert" className="mt-5 rounded-2xl bg-rose-50 p-4 text-sm text-rose-800 dark:bg-rose-500/15 dark:text-rose-200">{apiError}</p>}
        {loading && <div role="status" className="mt-5 h-3 animate-pulse rounded-full bg-violet-300"><span className="sr-only">Calculating your score</span></div>}

        <div className="mt-8 flex justify-between gap-3">
          <Button variant="outline" onClick={() => goTo(step - 1)} disabled={step === 0 || loading}><ArrowLeft className="size-4" />Previous</Button>
          <Button key={step === REVIEW ? 'predict' : 'next'} type="submit" disabled={loading}>
            {step < REVIEW ? <>Next<ArrowRight className="size-4" /></>
              : loading ? <><Loader2 className="size-4 animate-spin" />Predicting…</>
              : <><Sparkles className="size-4" />Predict My Score</>}
          </Button>
        </div>
      </form>
    </div>
  )
}
