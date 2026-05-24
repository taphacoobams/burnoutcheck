import { motion } from 'framer-motion'

function IconCalm({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <path d="M20 36c4-6 8-8 12-8s8 2 12 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="28" r="2" fill="currentColor" />
      <circle cx="40" cy="28" r="2" fill="currentColor" />
    </svg>
  )
}

function IconBalance({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path d="M32 12v40M16 52h32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 12L20 28h24L32 12z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="32" cy="36" r="6" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function IconAlert({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path d="M32 8L56 52H8L32 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 24v16M32 44v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export const RISK_CONFIG = {
  'Low Risk': {
    stroke: '#34d399',
    label: 'Faible',
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'from-emerald-400/20',
    glow: 'shadow-[0_0_40px_-10px_rgba(52,211,153,0.5)]',
    Icon: IconCalm,
  },
  'Medium Risk': {
    stroke: '#fbbf24',
    label: 'Modéré',
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'from-amber-400/20',
    glow: 'shadow-[0_0_40px_-10px_rgba(251,191,36,0.4)]',
    Icon: IconBalance,
  },
  'High Risk': {
    stroke: '#f87171',
    label: 'Élevé',
    text: 'text-red-500 dark:text-red-400',
    bg: 'from-red-400/20',
    glow: 'shadow-[0_0_40px_-10px_rgba(248,113,113,0.45)]',
    Icon: IconAlert,
  },
}

export default function RiskGauge({ category, score, confidence }) {
  const cfg = RISK_CONFIG[category] || RISK_CONFIG['Medium Risk']
  const pct = Math.min(Math.max(score * 100, 5), 100)
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (pct / 100) * circumference
  const { Icon } = cfg

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card bg-gradient-to-b ${cfg.bg} to-transparent p-8 text-center ${cfg.glow}`}
    >
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className={`mx-auto mb-2 flex h-16 w-16 items-center justify-center ${cfg.text}`}
      >
        <Icon className="h-14 w-14" />
      </motion.div>
      <svg className="mx-auto h-36 w-36 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" className="text-gray-200 dark:text-white/10" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={cfg.stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </svg>
      <p className={`-mt-20 text-2xl font-bold ${cfg.text}`}>{cfg.label}</p>
      <p className="mt-6 text-sm page-muted">Confiance {(confidence * 100).toFixed(0)}%</p>
    </motion.div>
  )
}
