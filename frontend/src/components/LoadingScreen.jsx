import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
      <motion.div
        className="h-16 w-16 rounded-full border-2 border-brand-500/30 border-t-brand-500"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 text-lg text-gray-400"
      >
        Analyse de votre profil en cours…
      </motion.p>
      <p className="mt-2 text-sm text-gray-500">Calcul du score et des recommandations…</p>
    </div>
  )
}
