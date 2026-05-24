import { motion } from 'framer-motion'

const METRICS = [
  { key: 'resource_allocation', label: 'Charge', max: 10 },
  { key: 'mental_fatigue_score', label: 'Fatigue', max: 10 },
  { key: 'tenure_years', label: 'Ancienneté', max: 20 },
]

export default function ProfileChart({ form }) {
  if (!form) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 md:p-8"
    >
      <h3 className="mb-6 text-lg font-semibold page-heading">Votre profil</h3>
      <motion.div
        className="flex items-end justify-around gap-4 h-44"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        {METRICS.map(({ key, label, max }) => {
          const val = Number(form[key] ?? 0)
          const pct = Math.min(100, (val / max) * 100)
          return (
            <motion.div
              key={key}
              variants={{ hidden: { opacity: 0, scaleY: 0 }, visible: { opacity: 1, scaleY: 1 } }}
              className="flex flex-1 flex-col items-center gap-2 origin-bottom"
            >
              <span className="text-sm font-semibold text-brand-600 dark:text-brand-300">
                {val.toString().replace('.', ',')}
              </span>
              <div className="relative flex h-32 w-full max-w-[4rem] items-end justify-center rounded-t-xl bg-gray-100 dark:bg-surface-700">
                <motion.div
                  className="w-full rounded-t-xl bg-gradient-to-t from-brand-700 to-brand-400"
                  initial={{ height: 0 }}
                  animate={{ height: `${pct}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
              <span className="text-xs page-muted">{label}</span>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
