import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const NAV = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/questionnaire', label: 'Évaluation' },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/80 backdrop-blur-lg dark:border-white/5 dark:bg-surface-900/80"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-lg font-bold text-white">
            B
          </span>
          <span className="text-lg font-semibold tracking-tight page-heading">
            Burnout<span className="text-brand-600 dark:text-brand-400">Check</span>
          </span>
        </Link>
        <motion.div className="flex items-center gap-1 sm:gap-2">
          {NAV.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                pathname === to
                  ? 'bg-brand-600/15 text-brand-700 dark:bg-brand-600/20 dark:text-brand-300'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </motion.div>
      </nav>
    </motion.header>
  )
}
