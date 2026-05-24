import { motion } from 'framer-motion'
import Tooltip from './Tooltip'

export default function StatCard({ label, value, suffix = '', sub, delay = 0, tooltip }) {
  const labelNode = tooltip ? (
    <Tooltip label={tooltip}>
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
    </Tooltip>
  ) : (
    <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card p-6"
    >
      {labelNode}
      <p className="mt-2 text-3xl font-bold page-heading">
        {value}
        {suffix && <span className="text-lg text-brand-600 dark:text-brand-400">{suffix}</span>}
      </p>
      {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
    </motion.div>
  )
}
