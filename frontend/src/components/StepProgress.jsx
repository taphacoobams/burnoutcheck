import { Link, useLocation } from 'react-router-dom'

const STEPS = [
  { path: '/', label: 'Accueil', step: 1 },
  { path: '/dashboard', label: 'Dashboard', step: 2 },
  { path: '/questionnaire', label: 'Évaluation', step: 3 },
  { path: '/result', label: 'Résultat', step: 4 },
]

export default function StepProgress() {
  const { pathname } = useLocation()
  const current = STEPS.find((s) => s.path === pathname)?.step ?? 0

  if (current === 0) return null

  return (
    <nav aria-label="Étapes du parcours" className="border-b border-gray-200 bg-white/70 dark:border-white/5 dark:bg-surface-900/60">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <ol className="flex items-center justify-between gap-1 sm:gap-2">
          {STEPS.map(({ path, label, step }) => {
            const done = step < current
            const active = step === current
            const clickable = done || active

            const content = (
              <>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold sm:h-8 sm:w-8 ${
                    active
                      ? 'bg-brand-600 text-white'
                      : done
                        ? 'bg-brand-600/30 text-brand-300'
                        : 'bg-gray-200 text-gray-500 dark:bg-surface-700 dark:text-gray-500'
                  }`}
                >
                  {step}
                </span>
                <span
                  className={`hidden truncate text-xs sm:inline sm:text-sm ${
                    active ? 'font-medium text-gray-900 dark:text-white' : done ? 'text-gray-500 dark:text-gray-400' : 'text-gray-400 dark:text-gray-600'
                  }`}
                >
                  {label}
                </span>
              </>
            )

            return (
              <li key={path} className="flex flex-1 items-center">
                {clickable && step <= current ? (
                  <Link
                    to={path}
                    className={`flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1 py-1 transition sm:px-2 ${
                      active ? 'text-white' : 'hover:text-brand-300'
                    }`}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex min-w-0 flex-1 items-center gap-2 px-1 opacity-50 sm:px-2">
                    {content}
                  </div>
                )}
                {step < 4 && (
                  <div
                    className={`mx-1 hidden h-px flex-1 sm:block ${step < current ? 'bg-brand-500/50' : 'bg-white/10'}`}
                    aria-hidden
                  />
                )}
              </li>
            )
          })}
        </ol>
        <p className="mt-2 text-center text-xs text-gray-500 sm:hidden">
          Étape {current} sur 4 — {STEPS.find((s) => s.step === current)?.label}
        </p>
      </div>
    </nav>
  )
}
