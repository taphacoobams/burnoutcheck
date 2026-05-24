import { motion } from 'framer-motion'

export default function RecommendationCard({ recommendations }) {
  if (!recommendations?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-8"
    >
      <h3 className="mb-6 text-lg font-semibold">Recommandations personnalisées</h3>
      <ul className="space-y-4">
        {recommendations.map((rec, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
            className="flex gap-3 text-gray-300"
          >
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600/30 text-xs text-brand-300">
              {i + 1}
            </span>
            <span>{rec}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
