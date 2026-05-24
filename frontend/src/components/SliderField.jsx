import { motion, AnimatePresence } from 'framer-motion'

export default function SliderField({
  title,
  value,
  onChange,
  min,
  max,
  step,
  textLabel,
  hint,
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-surface-800/40 p-5">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
        <label className="text-sm font-medium text-gray-300">{title}</label>
        <AnimatePresence mode="wait">
          <motion.p
            key={textLabel}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-base font-semibold text-brand-300 sm:max-w-[55%] sm:text-right"
          >
            {textLabel}
          </motion.p>
        </AnimatePresence>
      </div>
      {hint && <p className="mb-4 text-xs text-gray-500">{hint}</p>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        className="w-full accent-brand-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="mt-2 flex justify-between text-xs text-gray-600">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
