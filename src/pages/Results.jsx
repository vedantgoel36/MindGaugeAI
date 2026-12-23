import { Navigate, useLocation } from 'react-router-dom'
import { CalendarDays, Download, GraduationCap, HeartPulse, Home, History, RotateCcw, Smartphone, UserRound } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard'
import Button from '../components/Button'
import Disclaimer from '../components/Disclaimer'
import ScoreGauge from '../components/ScoreGauge'
import { display, FIELDS } from '../utils/options'
import { downloadReport } from '../utils/report'
import { getSuggestions } from '../utils/suggestions'

const groups = [
  ['Assessment Overview', UserRound, ['age', 'gender', 'country']],
  ['Digital Lifestyle', Smartphone, ['most_used_platform', 'purpose_of_use', 'avg_daily_usage_hours', 'daily_unlocks']],
  ['Academic Lifestyle', GraduationCap, ['academic_level', 'study_hours']],
  ['Personal Activity', HeartPulse, ['physical_activity_hours', 'sleep_hours_per_night', 'stress_level']],
]

export default function Results() {
  const { state } = useLocation()
  if (!state?.payload || typeof state.score !== 'number') return <Navigate to="/assessment" replace />
  const suggestions = getSuggestions(state.payload)

  return (
    <div className="container-x space-y-6 py-10">
      <AnimatedCard className="text-center">
        <h1 className="mb-2 text-2xl font-extrabold sm:text-3xl">Your Predicted Mental Wellness Score</h1>
        <p className="muted mb-6 flex items-center justify-center gap-2 text-sm"><CalendarDays className="size-4" />{new Date(state.date).toLocaleString(undefined, { dateStyle: 'long', timeStyle: 'short' })}</p>
        <ScoreGauge score={state.score} />
      </AnimatedCard>
      <Disclaimer />

      <div className="grid gap-5 md:grid-cols-2">
        {groups.map(([title, Icon, fields], i) => (
          <AnimatedCard key={title} delay={i * 0.08}>
            <h2 className="mb-3 flex items-center gap-3 font-bold"><span className="icon-box"><Icon className="size-5" /></span>{title}</h2>
            <dl className="space-y-2 text-sm">
              {fields.map((f) => (
                <div key={f} className="flex justify-between gap-4"><dt className="muted">{FIELDS[f].label}</dt><dd className="text-right font-semibold break-all">{display(f, state.payload[f])}</dd></div>
              ))}
            </dl>
          </AnimatedCard>
        ))}
      </div>

      <AnimatedCard>
        <h2 className="text-xl font-bold">General Wellness Suggestions</h2>
        <p className="muted mb-4 text-sm">General information based on your answers. The model did not generate these.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {suggestions.map((s) => (
            <li key={s.title} className="rounded-2xl bg-violet-50 p-4 dark:bg-white/5"><p className="font-bold">{s.title}</p><p className="muted text-sm">{s.text}</p></li>
          ))}
        </ul>
      </AnimatedCard>

      <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <Button onClick={() => downloadReport(state, suggestions)}><Download className="size-4" />Download Report</Button>
        <Button to="/assessment" variant="outline"><RotateCcw className="size-4" />Take Another Assessment</Button>
        <Button to="/history" variant="outline"><History className="size-4" />View Assessment History</Button>
        <Button to="/" variant="outline"><Home className="size-4" />Return to Home</Button>
      </div>
    </div>
  )
}
