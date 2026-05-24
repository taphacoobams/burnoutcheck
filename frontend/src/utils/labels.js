/** Libellés FR affichés à l'utilisateur (valeurs API en anglais conservées en interne) */

export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Homme' },
  { value: 'Female', label: 'Femme' },
]

export const COMPANY_TYPE_OPTIONS = [
  { value: 'Service', label: 'Services' },
  { value: 'Product', label: 'Produit' },
]

export const WFH_OPTIONS = [
  { value: 'Yes', label: 'Oui' },
  { value: 'No', label: 'Non' },
]

export const DESIGNATION_OPTIONS = [
  { value: 'Worker', label: 'Employé' },
  { value: 'Staff', label: 'Personnel' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Executive', label: 'Direction' },
]

export const RISK_LABELS = {
  'Low Risk': 'Risque faible',
  'Medium Risk': 'Risque modéré',
  'High Risk': 'Risque élevé',
}

export function translateRisk(category) {
  return RISK_LABELS[category] || category
}

export function translateDirection(direction) {
  if (direction === 'increases') return 'augmente le risque'
  if (direction === 'decreases') return 'diminue le risque'
  return direction
}

/** Retourne un libellé lisible selon une échelle [seuil max, texte] */
function labelFromScale(value, scale) {
  const v = Number(value)
  for (const [max, text] of scale) {
    if (v <= max) return text
  }
  return scale[scale.length - 1][1]
}

const WORKLOAD_SCALE = [
  [2, 'Très légère — peu de tâches, rythme calme'],
  [3.5, 'Légère — charge raisonnable, marge de manœuvre'],
  [5, 'Modérée — rythme soutenu mais gérable'],
  [6.5, 'Élevée — souvent débordé·e, peu de répit'],
  [8, 'Très élevée — surcharge fréquente, pression forte'],
  [10, 'Extrême — surcharge chronique, difficile à tenir'],
]

const FATIGUE_SCALE = [
  [0.5, 'Aucune — forme mentale excellente'],
  [2, 'Très faible — légère lassitude passagère'],
  [4, 'Faible — un peu fatigué·e mais fonctionnel·le'],
  [5.5, 'Modérée — fatigue notable en fin de journée'],
  [7, 'Élevée — épuisement mental fréquent'],
  [8.5, 'Très élevée — difficulté à récupérer'],
  [10, 'Extrême — épuisement mental intense'],
]

const TENURE_SCALE = [
  [0.5, 'Moins d\'un an — tout juste arrivé·e'],
  [2, '1 à 2 ans — période d\'intégration'],
  [4, '3 à 4 ans — bien installé·e dans le poste'],
  [7, '5 à 7 ans — expérience solide dans l\'entreprise'],
  [10, '8 à 10 ans — profil confirmé'],
  [15, '11 à 15 ans — grande ancienneté'],
  [20, 'Plus de 15 ans — très longue présence'],
]

export function workloadLabel(value) {
  return labelFromScale(value, WORKLOAD_SCALE)
}

export function fatigueLabel(value) {
  return labelFromScale(value, FATIGUE_SCALE)
}

export function tenureLabel(value) {
  return labelFromScale(value, TENURE_SCALE)
}

export function tenureDisplay(value) {
  const y = Number(value)
  if (y < 1) return 'Moins d\'un an'
  if (y === 1) return '1 an'
  if (Number.isInteger(y)) return `${y} ans`
  return `${y.toString().replace('.', ',')} ans`
}
