import { useState } from 'react'

export default function Tooltip({ label, children }) {
  const [open, setOpen] = useState(false)

  return (
    <span className="relative inline-flex items-center gap-1.5">
      {children}
      <button
        type="button"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-gray-300 text-[10px] font-bold text-gray-500 dark:border-white/20 dark:text-gray-400"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={`Info : ${label}`}
      >
        ?
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-56 -translate-x-1/2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs leading-relaxed text-gray-600 shadow-xl dark:border-white/10 dark:bg-surface-800 dark:text-gray-300"
        >
          {label}
        </span>
      )}
    </span>
  )
}
