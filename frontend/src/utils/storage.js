const KEYS = {
  form: 'burnoutcheck_form',
  result: 'burnoutcheck_result',
  previous: 'burnoutcheck_previous',
}

export function saveEvaluation(form, result) {
  const prevForm = sessionStorage.getItem(KEYS.form)
  const prevResult = sessionStorage.getItem(KEYS.result)
  if (prevForm && prevResult) {
    sessionStorage.setItem(
      KEYS.previous,
      JSON.stringify({
        form: JSON.parse(prevForm),
        result: JSON.parse(prevResult),
      }),
    )
  }
  sessionStorage.setItem(KEYS.form, JSON.stringify(form))
  sessionStorage.setItem(KEYS.result, JSON.stringify(result))
}

export function getForm() {
  const raw = sessionStorage.getItem(KEYS.form)
  return raw ? JSON.parse(raw) : null
}

export function getResult() {
  const raw = sessionStorage.getItem(KEYS.result)
  return raw ? JSON.parse(raw) : null
}

export function getPreviousEvaluation() {
  const raw = sessionStorage.getItem(KEYS.previous)
  return raw ? JSON.parse(raw) : null
}

export function clearPreviousEvaluation() {
  sessionStorage.removeItem(KEYS.previous)
}
