import { motion } from 'framer-motion'
import { translateRisk } from '../utils/labels'

function CompareRow({ label, yours, average, unit = '', higherIsWorse = true }) {
  const y = Number(yours)
  const a = Number(average)
  const diff = y - a
  const above = diff > 0.05
  const below = diff < -0.05
  let badge = 'Proche de la moyenne'
  let badgeClass = 'text-gray-400 bg-white/5'

  if (above && higherIsWorse) {
    badge = 'Au-dessus de la moyenne'
    badgeClass = 'text-amber-300 bg-amber-500/10'
  } else if (below && higherIsWorse) {
    badge = 'En-dessous de la moyenne'
    badgeClass = 'text-emerald-300 bg-emerald-500/10'
  } else if (above && !higherIsWorse) {
    badge = 'Au-dessus de la moyenne'
    badgeClass = 'text-emerald-300 bg-emerald-500/10'
  } else if (below && !higherIsWorse) {
    badge = 'En-dessous de la moyenne'
    badgeClass = 'text-amber-300 bg-amber-500/10'
  }

  return (
    <div className="flex flex-col gap-2 border-b border-white/5 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-medium text-gray-200">{label}</p>
        <p className="mt-1 text-sm text-gray-400">
          Vous : <span className="text-white">{yours}{unit}</span>
          {' · '}
          Moyenne : <span className="text-gray-300">{average}{unit}</span>
        </p>
      </div>
      <span className={`self-start rounded-full px-3 py-1 text-xs font-medium ${badgeClass}`}>
        {badge}
      </span>
    </div>
  )
}

export default function CompareVsAverage({ form, stats, result }) {
  if (!form || !stats) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 md:p-8"
    >
      <h3 className="mb-2 text-lg font-semibold">Vous vs la moyenne</h3>
      <p className="mb-6 text-sm text-gray-400">
        Comparaison avec les {stats.total_employees.toLocaleString('fr-FR')} profils du jeu de données.
      </p>
      <CompareRow
        label="Fatigue mentale"
        yours={form.mental_fatigue_score}
        average={stats.avg_mental_fatigue}
        unit="/10"
      />
      <CompareRow
        label="Charge de travail"
        yours={form.resource_allocation}
        average={stats.avg_resource_allocation}
        unit="/10"
      />
      {stats.avg_tenure_years != null && (
        <CompareRow
          label="Ancienneté"
          yours={form.tenure_years}
          average={stats.avg_tenure_years}
          unit=" ans"
          higherIsWorse={false}
        />
      )}
      <CompareRow
        label="Taux de burnout estimé"
        yours={(result.burn_rate_estimate * 100).toFixed(1)}
        average={(stats.avg_burn_rate * 100).toFixed(1)}
        unit="%"
      />
      <p className="mt-4 text-xs text-gray-500">
        Risque actuel : <span className="text-brand-300">{translateRisk(result.risk_category)}</span>
      </p>
    </motion.div>
  )
}
