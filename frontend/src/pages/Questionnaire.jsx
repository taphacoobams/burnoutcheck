import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuestionnaireForm from '../components/QuestionnaireForm'
import LoadingScreen from '../components/LoadingScreen'
import { predictBurnout } from '../services/api'
import { getForm, saveEvaluation } from '../utils/storage'

export default function Questionnaire() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const savedForm = getForm()

  const handleSubmit = async (formData) => {
    setLoading(true)
    setError(null)
    try {
      const result = await predictBurnout(formData)
      saveEvaluation(formData, result)
      navigate('/result')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Impossible de contacter l\'API. Lancez le backend sur le port 8000.',
      )
      setLoading(false)
    }
  }

  if (loading) return <LoadingScreen />

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Évaluation du risque</h1>
        <p className="mt-3 text-gray-400">
          {savedForm
            ? 'Modifiez vos réponses pour une nouvelle simulation.'
            : '7 critères · prédiction instantanée'}
        </p>
      </div>
      {error && (
        <div className="mx-auto mb-6 max-w-2xl rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
          {error}
        </div>
      )}
      <QuestionnaireForm
        onSubmit={handleSubmit}
        loading={loading}
        initialValues={savedForm}
      />
    </section>
  )
}
