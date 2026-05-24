import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const SCENARIOS = [
  {
    title: 'Manager en surcharge',
    desc: 'Charge 8/10, fatigue 7/10 — découvrez comment réduire le risque en ajustant vos habitudes.',
    tag: 'Cadre',
    color: 'border-amber-500/30 bg-amber-500/5',
  },
  {
    title: 'Employé en télétravail',
    desc: 'WFH 4 j/sem., fatigue modérée — comparez votre profil aux tendances du dataset.',
    tag: 'Remote',
    color: 'border-brand-500/30 bg-brand-500/5',
  },
  {
    title: 'Début de carrière',
    desc: 'Ancienneté faible, charge élevée — identifiez les signaux précoces de burnout.',
    tag: 'Junior',
    color: 'border-emerald-500/30 bg-emerald-500/5',
  },
]

export default function UseCaseScenarios() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <h2 className="mb-8 text-center text-2xl font-semibold page-heading">Cas d&apos;usage</h2>
      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {SCENARIOS.map((s) => (
          <motion.article
            key={s.title}
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className={`glass-card border p-6 ${s.color}`}
          >
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-white/10 dark:text-gray-300">
              {s.tag}
            </span>
            <h3 className="mt-4 text-lg font-semibold page-heading">{s.title}</h3>
            <p className="mt-2 text-sm page-muted">{s.desc}</p>
          </motion.article>
        ))}
      </motion.div>
      <div className="mt-10 text-center">
        <Link to="/questionnaire" className="btn-primary">
          Tester mon profil
        </Link>
      </div>
    </section>
  )
}
