const KEY = 'mindgauge.history'
// Age, gender and country are deliberately not saved.
const SAVED = ['most_used_platform', 'purpose_of_use', 'avg_daily_usage_hours', 'daily_unlocks', 'study_hours', 'physical_activity_hours', 'sleep_hours_per_night', 'stress_level']

export function getHistory() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(list) ? list.filter((e) => e && typeof e.score === 'number' && e.date && e.details) : []
  } catch {
    return []
  }
}

export function saveAssessment({ score, date, payload }) {
  const details = Object.fromEntries(SAVED.map((k) => [k, payload[k]]))
  try {
    const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, score, date, details }
    localStorage.setItem(KEY, JSON.stringify([...getHistory(), entry].slice(-100)))
    return true
  } catch {
    return false
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(KEY)
    return true
  } catch {
    return false
  }
}
