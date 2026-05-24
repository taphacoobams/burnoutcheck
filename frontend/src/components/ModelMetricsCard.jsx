export default function ModelMetricsCard({ metrics }) {
  if (!metrics) return null

  const modelNames = { xgboost: 'XGBoost', catboost: 'CatBoost', random_forest: 'Forêt aléatoire', logistic_regression: 'Régression logistique' }
  const modelLabel = modelNames[metrics.best_model] || metrics.best_model

  const items = [
    { label: 'Modèle retenu', value: modelLabel },
    { label: 'Score F1', value: `${(metrics.f1_score * 100).toFixed(1)} %` },
    { label: 'AUC-ROC', value: `${(metrics.roc_auc * 100).toFixed(1)} %` },
    { label: 'Exactitude', value: `${(metrics.accuracy * 100).toFixed(1)} %` },
  ]

  return (
    <div className="glass-card p-6 md:p-8">
      <h3 className="mb-6 text-lg font-semibold">Performance du modèle ML</h3>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl bg-surface-800/80 p-4 text-center">
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="mt-1 text-lg font-semibold text-brand-300">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
