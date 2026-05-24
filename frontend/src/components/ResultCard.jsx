import { motion } from 'framer-motion'
import RiskGauge from './RiskGauge'
import WellbeingScore from './WellbeingScore'
import ProfileChart from './ProfileChart'
import { translateDirection, translateRisk } from '../utils/labels'

export default function ResultCard({ result, form }) {
  if (!result) return null

  const wellbeing =
    result.wellbeing_score ?? Math.round(100 - (result.burn_rate_estimate ?? 0.5) * 100)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold md:text-4xl page-heading">Vos résultats</h1>
        <p className="mt-3 page-muted">{result.message}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <RiskGauge
          category={result.risk_category}
          score={result.risk_score}
          confidence={result.confidence}
        />
        <WellbeingScore score={wellbeing} />
        <ProfileChart form={form} />
      </div>

      <div className="glass-card p-8">
        <h3 className="mb-4 text-lg font-semibold page-heading">Taux de burnout estimé</h3>
        <p className="text-4xl font-bold text-brand-600 dark:text-brand-400">
          {(result.burn_rate_estimate * 100).toFixed(0)}%
        </p>
        <p className="mt-4 text-sm page-muted">
          Catégorie : <span className="font-medium page-heading">{translateRisk(result.risk_category)}</span>
        </p>
        <motion.div className="mt-6 h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-surface-700">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
            initial={{ width: 0 }}
            animate={{ width: `${result.burn_rate_estimate * 100}%` }}
            transition={{ duration: 1 }}
          />
        </motion.div>
      </div>

      <div className="glass-card p-8">
        <h3 className="mb-6 text-lg font-semibold page-heading">Facteurs clés</h3>
        <ul className="space-y-4">
          {result.top_factors?.map((f, i) => (
            <li key={i} className="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-white/5">
              <span className="page-heading">{f.feature}</span>
              <span className="text-sm page-muted">
                Impact {(f.impact * 100).toFixed(1)}% · {translateDirection(f.direction)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
