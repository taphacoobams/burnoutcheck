import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  COMPANY_TYPE_OPTIONS,
  DESIGNATION_OPTIONS,
  fatigueLabel,
  GENDER_OPTIONS,
  tenureDisplay,
  tenureLabel,
  WFH_OPTIONS,
  workloadLabel,
} from '../utils/labels'
import SliderField from './SliderField'

const INITIAL = {
  gender: 'Male',
  company_type: 'Service',
  wfh_setup: 'Yes',
  designation: 'Staff',
  resource_allocation: 5,
  mental_fatigue_score: 5,
  tenure_years: 3,
  wfh_days_per_week: 2,
  overtime_hours_per_week: 0,
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="label-text">{label}</label>
      <select className="input-field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function QuestionnaireForm({ onSubmit, loading, initialValues = null }) {
  const [form, setForm] = useState(() => ({ ...INITIAL, ...initialValues }))
  const [showOptional, setShowOptional] = useState(
    Boolean(initialValues?.wfh_days_per_week != null || initialValues?.overtime_hours_per_week),
  )

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      resource_allocation: Number(form.resource_allocation),
      mental_fatigue_score: Number(form.mental_fatigue_score),
      tenure_years: Number(form.tenure_years),
      wfh_days_per_week: showOptional ? Number(form.wfh_days_per_week) : null,
      overtime_hours_per_week: showOptional ? Number(form.overtime_hours_per_week) : null,
    })
  }

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="glass-card mx-auto max-w-2xl p-8 md:p-10"
    >
      <h2 className="mb-2 text-2xl font-semibold">Questionnaire</h2>
      <p className="mb-8 text-gray-400">Répondez honnêtement pour une prédiction pertinente.</p>

      <div className="grid gap-6 md:grid-cols-2">
        <SelectField
          label="Genre"
          value={form.gender}
          onChange={(v) => update('gender', v)}
          options={GENDER_OPTIONS}
        />
        <SelectField
          label="Type d'entreprise"
          value={form.company_type}
          onChange={(v) => update('company_type', v)}
          options={COMPANY_TYPE_OPTIONS}
        />
        <SelectField
          label="Télétravail disponible"
          value={form.wfh_setup}
          onChange={(v) => update('wfh_setup', v)}
          options={WFH_OPTIONS}
        />
        <SelectField
          label="Niveau de poste"
          value={form.designation}
          onChange={(v) => update('designation', v)}
          options={DESIGNATION_OPTIONS}
        />
      </div>

      <div className="mt-8 space-y-4">
        <SliderField
          title="Charge de travail"
          value={form.resource_allocation}
          onChange={(v) => update('resource_allocation', v)}
          min={1}
          max={10}
          step={0.5}
          textLabel={workloadLabel(form.resource_allocation)}
          hint="Déplacez le curseur selon votre charge actuelle (tâches, deadlines, volume)."
        />
        <SliderField
          title="Fatigue mentale"
          value={form.mental_fatigue_score}
          onChange={(v) => update('mental_fatigue_score', v)}
          min={0}
          max={10}
          step={0.5}
          textLabel={fatigueLabel(form.mental_fatigue_score)}
          hint="Comment vous sentez-vous mentalement ces derniers jours ?"
        />
        <SliderField
          title={`Ancienneté · ${tenureDisplay(form.tenure_years)}`}
          value={form.tenure_years}
          onChange={(v) => update('tenure_years', v)}
          min={0}
          max={20}
          step={0.5}
          textLabel={tenureLabel(form.tenure_years)}
          hint="Temps passé dans votre entreprise actuelle."
        />
      </div>

      <motion.div className="mt-8 rounded-xl border border-dashed border-gray-300 p-5 dark:border-white/10">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={showOptional}
            onChange={(e) => setShowOptional(e.target.checked)}
            className="h-4 w-4 rounded accent-brand-600"
          />
          <span className="text-sm font-medium page-heading">Informations complémentaires (optionnel)</span>
        </label>
        {showOptional && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 space-y-4"
          >
            <SliderField
              title={`Jours de télétravail / semaine — ${form.wfh_days_per_week} j`}
              value={form.wfh_days_per_week}
              onChange={(v) => update('wfh_days_per_week', v)}
              min={0}
              max={5}
              step={1}
              textLabel={
                form.wfh_days_per_week === 0
                  ? '100 % présentiel'
                  : form.wfh_days_per_week >= 4
                    ? 'Majoritairement à distance'
                    : 'Hybride'
              }
              hint="Nombre de jours travaillés à domicile par semaine."
            />
            <SliderField
              title={`Heures supplémentaires / semaine — ${form.overtime_hours_per_week} h`}
              value={form.overtime_hours_per_week}
              onChange={(v) => update('overtime_hours_per_week', v)}
              min={0}
              max={20}
              step={1}
              textLabel={
                form.overtime_hours_per_week <= 2
                  ? 'Peu ou pas d’heures sup.'
                  : form.overtime_hours_per_week >= 8
                    ? 'Charge additionnelle importante'
                    : 'Quelques heures en plus'
              }
              hint="Estimation moyenne sur les dernières semaines."
            />
          </motion.div>
        )}
      </motion.div>

      <button type="submit" disabled={loading} className="btn-primary mt-10 w-full py-4 disabled:opacity-50">
        {loading ? 'Analyse en cours…' : 'Obtenir ma prédiction'}
      </button>
    </motion.form>
  )
}
