import { motion } from 'framer-motion'
import { RISK_LABELS as LABELS } from '../utils/labels'

const COLORS = {
  'Low Risk': 'bg-emerald-500',
  'Medium Risk': 'bg-amber-500',
  'High Risk': 'bg-red-500',
}

export default function RiskDistributionChart({ distribution }) {
  if (!distribution?.length) return null

  return (
    <div className="glass-card p-6 md:p-8">
      <h3 className="mb-6 text-lg font-semibold">Répartition des niveaux de risque</h3>
      <div className="space-y-5">
        {distribution.map((item, i) => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-gray-300">{LABELS[item.label] || item.label}</span>
              <span className="text-gray-400">
                {item.count.toLocaleString('fr-FR')} · {item.percentage}%
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-surface-700">
              <motion.div
                className={`h-full rounded-full ${COLORS[item.label] || 'bg-brand-500'}`}
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ delay: 0.1 * i, duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
