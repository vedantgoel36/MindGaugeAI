import axios from 'axios'
import { toPayload, validate } from '../utils/validation'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://mindgaugeai.onrender.com',
  headers: { 'Content-Type': 'application/json' },
  timeout: 90000,
})

export class ApiError extends Error {}

function friendly(error) {
  if (error.code === 'ECONNABORTED') return 'The prediction service took too long to respond. Please try again.'
  if (!error.response) return 'Cannot reach the prediction service. Check that the FastAPI backend is running.'
  const { status, data } = error.response
  if (status === 422 && Array.isArray(data?.detail)) {
    return `The service rejected some values: ${data.detail.map((d) => `${d.loc?.at(-1)}: ${d.msg}`).join('; ')}`
  }
  return `The prediction service returned an error (${status}). Please try again.`
}

export async function predictScore(values) {
  if (Object.keys(validate(values)).length) throw new ApiError('Please fix the highlighted fields.')
  const payload = toPayload(values)
  let response
  try {
    response = await client.post('/predict', payload)
  } catch (error) {
    throw new ApiError(friendly(error))
  }
  const score = response.data?.predicted_mental_health_score
  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 10) {
    throw new ApiError('The service returned an unexpected response, so no score is shown.')
  }
  return { score, payload }
}
