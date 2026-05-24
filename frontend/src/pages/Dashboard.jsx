import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchDashboardStats } from '../services/api'
import StatCard from '../components/StatCard'
import RiskDistributionChart from '../components/RiskDistributionChart'
import WfhComparisonChart from '../components/WfhComparisonChart'
import LoadingScreen from '../components/LoadingScreen'
import ErrorState from '../components/ErrorState'
import { RISK_LABELS } from '../utils/labels'
import { DASHBOARD_TOOLTIPS } from '../config/dashboardTooltips'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    fetchDashboardStats()
      .then(setStats)
      .catch(() =>
        setError('Le serveur ne répond pas. Vérifiez que l\'API est lancée sur le port 8000.'),
      )
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <LoadingScreen />
  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <ErrorState message={error} onRetry={load} />
      </section>
    )
  }

  const fatigueEntries = Object.entries(stats.fatigue_by_risk || {})
  const fatigueLabels = RISK_LABELS

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold md:text-4xl page-heading">Dashboard analytique</h1>
          <p className="mt-3 max-w-xl page-muted">
            Statistiques sur {stats.total_employees.toLocaleString('fr-FR')} profils employés.
            Consultez les tendances avant votre évaluation personnelle.
          </p>
        </div>
        <Link to="/questionnaire" className="btn-primary shrink-0 px-8 py-4 shadow-glow">
          Passer à mon évaluation →
        </Link>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Profils analysés"
          value={stats.total_employees.toLocaleString('fr-FR')}
          sub="Données agrégées"
          tooltip={DASHBOARD_TOOLTIPS.employees}
          delay={0}
        />
        <StatCard
          label="Taux de burnout moyen"
          value={(stats.avg_burn_rate * 100).toFixed(1)}
          suffix="%"
          tooltip={DASHBOARD_TOOLTIPS.burnRate}
          delay={0.05}
        />
        <StatCard
          label="Fatigue mentale moy."
          value={stats.avg_mental_fatigue}
          suffix="/10"
          tooltip={DASHBOARD_TOOLTIPS.fatigue}
          delay={0.1}
        />
        <StatCard
          label="Télétravail disponible"
          value={stats.wfh_available_pct}
          suffix="%"
          sub={`${stats.total_predictions} évaluations via l'app`}
          tooltip={DASHBOARD_TOOLTIPS.wfh}
          delay={0.15}
        />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <RiskDistributionChart distribution={stats.risk_distribution} />
        <WfhComparisonChart comparison={stats.wfh_comparison} />
      </div>

      {fatigueEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card mt-8 p-6 md:p-8"
        >
          <h3 className="mb-6 text-lg font-semibold page-heading">Fatigue mentale par niveau de risque</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {fatigueEntries.map(([risk, avg]) => (
              <div key={risk} className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-center dark:border-white/5 dark:bg-surface-800/50">
                <p className="text-sm page-muted">{fatigueLabels[risk] || risk}</p>
                <p className="mt-2 text-2xl font-bold page-heading">
                  {avg}<span className="text-base text-gray-400">/10</span>
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-12 rounded-2xl border border-brand-500/20 bg-brand-500/10 p-8 text-center"
      >
        <h2 className="text-xl font-semibold page-heading">Prêt pour votre évaluation ?</h2>
        <p className="mx-auto mt-2 max-w-lg page-muted">
          En 2 minutes, obtenez votre score de risque, les facteurs clés et des recommandations personnalisées.
        </p>
        <Link to="/questionnaire" className="btn-primary mt-6 inline-flex px-10 py-4">
          Commencer mon évaluation
        </Link>
      </motion.div>
    </section>
  )
}
