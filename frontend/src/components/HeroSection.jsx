import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Comprenez votre{' '}
          <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-violet-300 bg-clip-text text-transparent">
            risque de burnout
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 md:text-xl">
          Consultez les tendances sur le dashboard, puis réalisez une évaluation
          personnalisée en quelques minutes — score, facteurs clés et recommandations.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/dashboard" className="btn-primary px-8 py-4 text-lg shadow-glow">
            Explorer le dashboard
          </Link>
          <Link to="/questionnaire" className="btn-ghost px-8 py-4 text-lg">
            Mon évaluation
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
