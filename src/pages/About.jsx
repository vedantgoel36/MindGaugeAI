import { motion } from 'framer-motion'
import { Atom, ArrowDown, BarChart3, BrainCircuit, ClipboardList, Database, Gauge, Server, Sheet, Sparkles, TreePine, User, Wind, Code, Cpu } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard'
import Disclaimer from '../components/Disclaimer'

const stack = [['Python', Code, 'Backend language'], ['Pandas', Sheet, 'Builds the input row'], ['Scikit-learn', Cpu, 'Preprocessing and model'], ['Random Forest', TreePine, 'Regression algorithm'], ['FastAPI', Server, 'Serves predictions'], ['React', Atom, 'User interface'], ['Tailwind CSS', Wind, 'Styling'], ['Framer Motion', Sparkles, 'Animation']]
const flow = [['User', User], ['Assessment Form', ClipboardList], ['React Frontend', Atom], ['FastAPI Backend', Server], ['Data Processing', Database], ['Random Forest Model', BrainCircuit], ['Predicted Mental Health Score', Gauge], ['Results Dashboard', BarChart3]]

export default function About() {
  return (
    <div className="container-x space-y-12 py-12">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold">About <span className="gradient-text">MindGauge AI</span></h1>
        <p className="muted mt-4 text-lg">MindGauge AI explores how digital habits, study and daily routine relate to a predicted mental wellness score. You answer twelve questions and see the model's estimate on a 0–10 scale.</p>
      </header>

      <AnimatedCard className="mx-auto max-w-3xl">
        <h2 className="mb-3 flex items-center gap-3 text-xl font-bold"><span className="icon-box"><TreePine /></span>Machine Learning Technology</h2>
        <p className="muted">A Random Forest is a group of many decision trees. Each tree asks a series of questions about the inputs, such as sleep or usage hours, and arrives at its own number. For a score like this one, the forest averages the trees' answers, which is usually steadier than relying on a single tree.</p>
        <p className="muted mt-3">Your answers are converted into the numeric form the model was trained on, with less common countries grouped as “Other”, and then passed to the trained model.</p>
      </AnimatedCard>

      <section>
        <h2 className="mb-6 text-center text-2xl font-extrabold">Technology Stack</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stack.map(([name, Icon, role], i) => (
            <AnimatedCard key={name} delay={(i % 4) * 0.08} hover className="!p-5 text-center">
              <span className="icon-box mx-auto mb-3"><Icon /></span>
              <h3 className="font-bold">{name}</h3>
              <p className="muted text-xs">{role}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-center text-2xl font-extrabold">System Architecture</h2>
        <ol className="mx-auto flex max-w-sm flex-col items-center">
          {flow.map(([label, Icon], i) => (
            <motion.li key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex w-full flex-col items-center">
              <div className="card flex w-full items-center gap-4 !p-3"><span className="icon-box"><Icon className="size-5" /></span><span className="font-semibold">{label}</span></div>
              {i < flow.length - 1 && <ArrowDown className="my-2 size-5 text-violet-500" aria-hidden="true" />}
            </motion.li>
          ))}
        </ol>
      </section>
      <Disclaimer />
    </div>
  )
}
