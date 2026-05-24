import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard'
import RecommendationCard from '../components/RecommendationCard'
import CompareVsAverage from '../components/CompareVsAverage'
import ActionNowCard from '../components/ActionNowCard'
import PreviousSimulationCompare from '../components/PreviousSimulationCompare'
import { fetchDashboardStats } from '../services/api'
import { getForm, getPreviousEvaluation, getResult } from '../utils/storage'

export default function Result() {
  const [result, setResult] = useState(null)
  const [form, setForm] = useState(null)
  const [stats, setStats] = useState(null)
  const [previous, setPrevious] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const res = getResult()
    const f = getForm()
    if (!res) {
      navigate('/questionnaire')
      return
    }
    setResult(res)
    setForm(f)
    setPrevious(getPreviousEvaluation())
    fetchDashboardStats().then(setStats).catch(() => {})
  }, [navigate])

  if (!result) return null

  return (
    <section className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <PreviousSimulationCompare previous={previous} current={result} />

      <ResultCard result={result} form={form} />

      <div className="mt-8 space-y-8">
        <CompareVsAverage form={form} stats={stats} result={result} />
        <RecommendationCard recommendations={result.recommendations} />
        <ActionNowCard form={form} result={result} />
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link to="/questionnaire" className="btn-primary">
          Refaire une simulation
        </Link>
        <Link to="/dashboard" className="btn-ghost">
          Retour au dashboard
        </Link>
      </div>
    </section>
  )
}
