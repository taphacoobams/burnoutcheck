import { motion } from 'framer-motion'
import { translateRisk } from '../utils/labels'

export default function PreviousSimulationCompare({ previous, current }) {
  if (!previous?.result || !current) return null

  const prevBurn = (previous.result.burn_rate_estimate * 100).toFixed(0)
  const currBurn = (current.burn_rate_estimate * 100).toFixed(0)
  const delta = Number(currBurn) - Number(prevBurn)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 rounded-xl border border-brand-500/25 bg-brand-500/10 p-5"
    >
      <h3 className="text-sm font-semibold text-brand-300">Comparaison avec votre simulation précédente</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-surface-900/50 p-3 text-center">
          <p className="text-xs text-gray-500">Avant</p>
          <p className="mt-1 font-semibold">{translateRisk(previous.result.risk_category)}</p>
          <p className="text-sm text-gray-400">{prevBurn}% burnout</p>
        </div>
        <div className="flex items-center justify-center text-2xl text-brand-400">→</div>
        <div className="rounded-lg bg-surface-900/50 p-3 text-center">
          <p className="text-xs text-gray-500">Maintenant</p>
          <p className="mt-1 font-semibold">{translateRisk(current.risk_category)}</p>
          <p className="text-sm text-gray-400">{currBurn}% burnout</p>
        </div>
      </div>
      {delta !== 0 && (
        <p className="mt-3 text-center text-sm text-gray-300">
          {delta > 0
            ? `Le taux estimé a augmenté de ${delta} point${delta > 1 ? 's' : ''}.`
            : `Le taux estimé a baissé de ${Math.abs(delta)} point${Math.abs(delta) > 1 ? 's' : ''}.`}
        </p>
      )}
    </motion.div>
  )
}
