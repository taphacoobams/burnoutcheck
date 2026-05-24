import { motion } from 'framer-motion'

function buildActions(form, result) {
  const actions = []
  const fatigue = Number(form?.mental_fatigue_score ?? 5)
  const workload = Number(form?.resource_allocation ?? 5)
  const risk = result?.risk_category

  if (workload >= 6) {
    actions.push({
      title: 'Bloquer 1 h de focus',
      desc: 'Calendrier : une plage sans réunion ni notifications pour traiter l’essentiel.',
    })
  } else {
    actions.push({
      title: 'Planifier une pause réelle',
      desc: '15 minutes loin de l’écran, sans téléphone, dans les 2 prochaines heures.',
    })
  }

  if (fatigue >= 6 || risk === 'High Risk') {
    actions.push({
      title: 'En parler à votre manager ou RH',
      desc: 'Partagez votre charge et fatigue — une réallocation peut être envisagée.',
    })
  } else {
    actions.push({
      title: 'Clôturer la journée à l’heure',
      desc: 'Fixez une heure de fin et coupez les outils pro (mail, Slack) après.',
    })
  }

  actions.push({
    title: 'Déjeuner sans écran',
    desc: '30 minutes minimum sans travail ni scroll — reset mental garanti.',
  })

  return actions.slice(0, 3)
}

export default function ActionNowCard({ form, result }) {
  const actions = buildActions(form, result)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass-card border-brand-500/20 p-6 md:p-8"
    >
      <h3 className="mb-2 text-lg font-semibold">Que faire maintenant ?</h3>
      <p className="mb-6 text-sm text-gray-400">Trois actions concrètes pour aujourd’hui.</p>
      <ul className="space-y-4">
        {actions.map((action, i) => (
          <li key={i} className="flex gap-4 rounded-xl bg-surface-800/60 p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold">
              {i + 1}
            </span>
            <div>
              <p className="font-medium text-white">{action.title}</p>
              <p className="mt-1 text-sm text-gray-400">{action.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
