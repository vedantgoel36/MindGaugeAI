import { useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import toast from 'react-hot-toast'
import { ChartLine, Trash2 } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { useTheme } from '../context/ThemeContext'
import { display, FIELDS } from '../utils/options'
import { clearHistory, getHistory } from '../utils/storage'

const short = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
const full = (d) => new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export default function History() {
  const [items, setItems] = useState(getHistory)
  const [selected, setSelected] = useState(null)
  const [confirming, setConfirming] = useState(false)
  const dark = useTheme().theme === 'dark'
  const axis = dark ? '#94a3b8' : '#64748b'

  const clear = () => {
    if (clearHistory()) { setItems([]); toast.success('History deleted.') }
    else toast.error('History could not be deleted.')
    setConfirming(false)
  }

  if (!items.length) {
    return (
      <div className="container-x py-20">
        <AnimatedCard className="mx-auto max-w-lg py-14 text-center">
          <span className="icon-box mx-auto mb-5 !size-16"><ChartLine className="size-8" /></span>
          <h1 className="text-2xl font-extrabold">No assessments yet.</h1>
          <p className="muted mt-2 mb-6">Complete your first assessment to start exploring your score history.</p>
          <Button to="/assessment">Start Assessment</Button>
        </AnimatedCard>
      </div>
    )
  }

  return (
    <div className="container-x space-y-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Assessment History</h1>
          <p className="muted text-sm">{items.length} assessment{items.length > 1 ? 's' : ''}, stored only in this browser.</p>
        </div>
        <Button variant="outline" onClick={() => setConfirming(true)}><Trash2 className="size-4" />Clear history</Button>
      </div>

      <AnimatedCard>
        <h2 className="mb-4 font-bold">Score trend</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={items} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 6" stroke={axis} strokeOpacity={0.25} />
              <XAxis dataKey="id" tickFormatter={(id) => short(items.find((i) => i.id === id)?.date)} stroke={axis} fontSize={12} minTickGap={16} />
              <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} stroke={axis} fontSize={12} />
              <Tooltip labelFormatter={(id) => full(items.find((i) => i.id === id)?.date)} formatter={(v) => [v.toFixed(2), 'Score']}
                contentStyle={{ background: dark ? '#1a1829' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 8px 30px #0003' }} />
              <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </AnimatedCard>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...items].reverse().map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setSelected(item)} className="card flex w-full items-center justify-between !p-5 text-left transition hover:-translate-y-1">
              <span><span className="block text-sm font-semibold">{full(item.date)}</span><span className="muted text-xs">View details</span></span>
              <span className="gradient-text text-2xl font-extrabold">{item.score.toFixed(2)}</span>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <Modal title={`Score ${selected.score.toFixed(2)} / 10`} onClose={() => setSelected(null)}>
          <p className="muted mb-3 text-sm">{full(selected.date)}</p>
          <dl className="space-y-2 text-sm">
            {Object.entries(selected.details).filter(([k]) => FIELDS[k]).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4"><dt className="muted">{FIELDS[k].label}</dt><dd className="font-semibold">{display(k, v)}</dd></div>
            ))}
          </dl>
          <Button className="mt-5 w-full" onClick={() => setSelected(null)}>Close</Button>
        </Modal>
      )}
      {confirming && (
        <Modal title="Delete all history?" onClose={() => setConfirming(false)}>
          <p className="muted mb-5 text-sm">This removes every saved assessment from this browser. It cannot be undone.</p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setConfirming(false)}>Cancel</Button>
            <Button variant="danger" onClick={clear}>Delete history</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
