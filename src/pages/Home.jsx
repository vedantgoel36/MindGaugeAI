import { motion } from 'framer-motion'
import { Activity, ArrowRight, BarChart3, BrainCircuit, ClipboardList, Cpu, History, Lock, Moon, ShieldCheck, Smartphone, Sparkles, SunMoon, Zap } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard'
import Button from '../components/Button'
import Disclaimer from '../components/Disclaimer'

const steps = [
  [ClipboardList, 'Enter Your Information', 'Provide your lifestyle, academic, and digital usage information.'],
  [BrainCircuit, 'AI-Powered Analysis', 'The Random Forest machine learning model processes what you submit.'],
  [BarChart3, 'View Your Results', 'Receive your predicted mental wellness score with a graphical view.'],
]
const features = [
  [Zap, 'Quick assessment', 'Twelve questions, split into three short steps.'],
  [BarChart3, 'Visual score', 'An animated gauge shows your score on a 0–10 scale.'],
  [History, 'Score history', 'Follow how your scores change over time, in this browser.'],
  [Sparkles, 'Wellness suggestions', 'General tips based on your answers, separate from the model.'],
  [SunMoon, 'Light and dark', 'A comfortable view at any hour, on any screen size.'],
  [Lock, 'Local history', 'Your history stays on your device and you can delete it.'],
]
const process = [['Personal', 'Age, gender, country, academic level'], ['Digital', 'Platform, purpose, daily usage, unlocks'], ['Lifestyle', 'Study, activity, sleep, stress'], ['Review', 'Check your answers, then predict']]

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="container-x scroll-mt-24 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-2 text-sm font-bold tracking-widest text-violet-600 uppercase dark:text-violet-300">{eyebrow}</p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </motion.div>
      {children}
    </section>
  )
}

function Float({ className, delay, children }) {
  return (
    <motion.div className={`card absolute flex items-center gap-3 !p-3 text-sm font-bold ${className}`} animate={{ y: [0, -10, 0] }} transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}>
      {children}
    </motion.div>
  )
}

function HeroArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="size-full">
        {[170, 125, 80].map((r, i) => (
          <motion.circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#8b5cf6" strokeOpacity={0.2 + i * 0.12} strokeDasharray="4 10"
            animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: 60 - i * 12, repeat: Infinity, ease: 'linear' }} style={{ originX: '50%', originY: '50%' }} />
        ))}
        {[[200, 30], [347, 285], [53, 285], [325, 200], [138, 92]].map(([x, y], i) => (
          <g key={i}>
            <line x1="200" y1="200" x2={x} y2={y} stroke="#8b5cf6" strokeOpacity=".25" />
            <motion.circle cx={x} cy={y} r="7" fill="#38bdf8" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }} />
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-2xl shadow-violet-500/50"><BrainCircuit className="size-14" /></div>
      </div>
      <Float className="top-6 left-0" delay={0}><Moon className="size-5 text-violet-500" />Sleep</Float>
      <Float className="top-1/4 right-0" delay={1}><Smartphone className="size-5 text-sky-500" />Screen time</Float>
      <Float className="bottom-10 left-4" delay={2}><Activity className="size-5 text-violet-500" />Activity</Float>
      <Float className="right-6 bottom-2" delay={1.5}><Cpu className="size-5 text-sky-500" />Random Forest</Float>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative">
        <div className="blob top-0 -left-20 size-72 bg-violet-400 dark:bg-violet-700" />
        <div className="blob top-40 right-0 size-72 bg-sky-300 dark:bg-sky-900" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">Understand Your Digital Lifestyle. <span className="gradient-text">Explore Your Mental Wellness.</span></h1>
            <p className="muted mt-6 max-w-xl text-lg">Discover insights into your digital habits and lifestyle through an AI-powered mental wellness score prediction platform.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/assessment">Start Your Assessment <ArrowRight className="size-4" /></Button>
              <Button to="/#how-it-works" variant="outline">Explore How It Works</Button>
            </div>
          </motion.div>
          <HeroArt />
        </div>
      </section>

      <Section id="about" eyebrow="About MindGauge AI" title="A clearer look at your daily habits">
        <AnimatedCard className="mx-auto max-w-3xl text-center">
          <p className="muted">MindGauge AI takes twelve details about your digital use, studies and daily routine and returns a predicted mental wellness score from 0 to 10, estimated by a trained regression model. It is a tool for reflection, not for diagnosis.</p>
        </AnimatedCard>
      </Section>

      <Section id="how-it-works" eyebrow="How It Works" title="Three simple steps">
        <ol className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute top-12 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-violet-400 to-sky-400 md:block" />
          {steps.map(([Icon, title, text], i) => (
            <li key={title} className="relative">
              <AnimatedCard delay={i * 0.15} hover className="h-full bg-white dark:bg-[#171526]">
                <span className="icon-box mb-4"><Icon /></span>
                <p className="text-xs font-bold text-violet-600 dark:text-violet-300">STEP {i + 1}</p>
                <h3 className="my-1 text-lg font-bold">{title}</h3>
                <p className="muted text-sm">{text}</p>
              </AnimatedCard>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="features" eyebrow="Key Features" title="Simple, visual and private by design">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, text], i) => (
            <AnimatedCard key={title} delay={(i % 3) * 0.1} hover>
              <span className="icon-box mb-4"><Icon /></span>
              <h3 className="font-bold">{title}</h3>
              <p className="muted mt-1 text-sm">{text}</p>
            </AnimatedCard>
          ))}
        </div>
      </Section>

      <Section eyebrow="Technology Behind the Platform" title="Built on an open stack">
        <ul className="flex flex-wrap justify-center gap-3">
          {['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'FastAPI', 'React', 'Tailwind CSS', 'Framer Motion'].map((t) => <li key={t} className="card !rounded-full !px-5 !py-2 text-sm font-semibold">{t}</li>)}
        </ul>
      </Section>

      <Section eyebrow="Assessment Process" title="What you will be asked">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([title, text], i) => (
            <AnimatedCard key={title} delay={i * 0.1}>
              <p className="gradient-text text-3xl font-extrabold">0{i + 1}</p>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="muted text-sm">{text}</p>
            </AnimatedCard>
          ))}
        </div>
      </Section>

      <Section eyebrow="Privacy and Responsible AI" title="Honest about what this is">
        <AnimatedCard className="mx-auto max-w-3xl space-y-4">
          <p className="flex gap-3"><ShieldCheck className="size-6 shrink-0 text-violet-600" /><span className="muted">Your answers are sent to the prediction API to calculate a score. History is kept only in this browser, without your age, gender or country, and you can delete it at any time.</span></p>
          <Disclaimer />
        </AnimatedCard>
      </Section>

      <section className="container-x py-10">
        <AnimatedCard className="!bg-gradient-to-br !from-violet-600 !to-indigo-600 py-12 text-center text-white">
          <h2 className="text-3xl font-extrabold">Ready to explore your score?</h2>
          <p className="mt-2 text-violet-100">Answer twelve questions in three short steps.</p>
          <Button to="/assessment" variant="outline" className="mt-6 !bg-white !text-violet-800">Start Assessment</Button>
        </AnimatedCard>
      </section>
    </>
  )
}
