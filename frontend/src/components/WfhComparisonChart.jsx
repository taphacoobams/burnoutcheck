import { motion } from 'framer-motion'

export default function WfhComparisonChart({ comparison }) {
  if (!comparison?.length) return null

  const max = Math.max(...comparison.map((c) => c.avg_burn_rate), 0.01)

  return (
    <div className="glass-card p-6 md:p-8">
      <h3 className="mb-2 text-lg font-semibold">Taux de burnout et télétravail</h3>
      <p className="mb-6 text-sm text-gray-400">Moyenne selon la disponibilité du télétravail</p>
      <div className="flex h-52 items-end justify-center gap-16">
        {comparison.map((item, i) => {
          const barPx = Math.max(12, (item.avg_burn_rate / max) * 160)
          return (
            <div key={item.wfh} className="flex flex-col items-center gap-3">
              <span className="text-sm font-medium text-brand-300">
                {(item.avg_burn_rate * 100).toFixed(0)}%
              </span>
              <motion.div
                className={`w-16 rounded-t-lg ${item.wfh === 'Yes' ? 'bg-brand-500' : 'bg-gray-600'}`}
                initial={{ height: 0 }}
                animate={{ height: barPx }}
                transition={{ delay: 0.2 * i, duration: 0.7 }}
              />
              <span className="text-sm text-gray-400">
                {item.wfh === 'Yes' ? 'Télétravail oui' : 'Télétravail non'}
              </span>
              <span className="text-xs text-gray-500">{item.count.toLocaleString('fr-FR')} profils</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
