import { motion } from 'framer-motion'

export default function WellbeingScore({ score }) {
  const color =
    score >= 70
      ? 'from-emerald-500 to-emerald-400'
      : score >= 45
        ? 'from-amber-500 to-amber-400'
        : 'from-red-500 to-red-400'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 text-center"
    >
      <p className="text-sm page-muted">Indice bien-être</p>
      <p className="mt-2 text-5xl font-bold page-heading">{score}</p>
      <p className="text-lg text-brand-600 dark:text-brand-400">/ 100</p>
      <p className="mt-3 text-sm page-muted">
        Plus le score est élevé, plus votre équilibre global est préservé.
      </p>
      <div className="mx-auto mt-6 h-3 max-w-xs overflow-hidden rounded-full bg-gray-200 dark:bg-surface-700">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, delay: 0.2 }}
        />
      </div>
    </motion.div>
  )
}
