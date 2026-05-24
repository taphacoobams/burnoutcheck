import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ResourcesSection from '../components/ResourcesSection'

const FAQ_ITEMS = [
  {
    q: 'Est-ce un diagnostic médical ?',
    a: 'Non. BurnoutCheck est un outil informatif basé sur des données statistiques et un modèle prédictif. Il ne remplace pas l’avis d’un médecin, d’un psychologue ou de votre service RH.',
  },
  {
    q: 'D’où viennent les données ?',
    a: 'Les statistiques du dashboard proviennent d’un dataset public d’analyse du burnout en entreprise (plus de 22 000 profils). Votre évaluation personnelle utilise un modèle entraîné sur ces données.',
  },
  {
    q: 'Mes données sont-elles stockées ?',
    a: 'Votre questionnaire peut être enregistré de façon anonyme côté serveur pour des statistiques d’usage. Aucun nom ni compte n’est requis. Les résultats restent dans votre navigateur (session) tant que vous ne fermez pas l’onglet.',
  },
  {
    q: 'Comment interpréter mon résultat ?',
    a: 'Le score indique un niveau de risque (faible, modéré, élevé) selon votre profil. Comparez-vous à la moyenne du dataset et suivez les recommandations — en cas de doute ou de mal-être durable, consultez un professionnel.',
  },
  {
    q: 'Puis-je refaire une simulation ?',
    a: 'Oui. Sur la page résultats, utilisez « Refaire une simulation » pour modifier vos réponses et comparer avec votre évaluation précédente.',
  },
]

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-gray-200 dark:border-white/5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left text-base font-medium page-heading"
      >
        {item.q}
        <span className="ml-4 text-brand-400">{open ? '−' : '+'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pb-5 text-sm leading-relaxed page-muted"
          >
            {item.a}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold page-heading">Questions fréquentes</h1>
      <p className="mt-3 page-muted">
        Tout ce qu’il faut savoir avant de commencer votre évaluation.
      </p>
      <div className="glass-card mt-10 px-6 md:px-8">
        {FAQ_ITEMS.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
      <ResourcesSection />
      <div className="mt-10 text-center">
        <Link to="/dashboard" className="btn-primary">
          Commencer par le dashboard
        </Link>
      </div>
    </section>
  )
}
