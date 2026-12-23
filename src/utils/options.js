// Allowed values must match the FastAPI StudentData model exactly.
export const GENDERS = ['Male', 'Female']
export const ACADEMIC_LEVELS = ['Undergraduate', 'Graduate', 'High School']
export const PLATFORMS = ['Facebook', 'LinkedIn', 'Instagram', 'Snapchat', 'Twitter', 'YouTube', 'TikTok', 'LINE', 'KakaoTalk', 'VKontakte', 'WhatsApp', 'WeChat']
export const PURPOSES = ['Networking', 'Education', 'Entertainment', 'News']
export const STRESS_LEVELS = ['Low', 'Medium', 'High', 'Very High']

// The backend groups countries by exact spelling, so these come first.
export const COUNTRIES = ['India', 'USA', 'Canada', 'Australia', 'UK', 'Germany', 'Mexico', 'Turkey', 'France',
  'Bangladesh', 'Brazil', 'China', 'Japan', 'Nepal', 'Pakistan', 'Russia', 'South Korea', 'Sri Lanka', 'United Arab Emirates', 'Other']

export const STEPS = [
  { title: 'Personal', heading: 'About you', fields: ['age', 'gender', 'country', 'academic_level'] },
  { title: 'Digital', heading: 'Your digital lifestyle', fields: ['most_used_platform', 'purpose_of_use', 'avg_daily_usage_hours', 'daily_unlocks'] },
  { title: 'Lifestyle', heading: 'Study, activity and rest', fields: ['study_hours', 'physical_activity_hours', 'sleep_hours_per_night', 'stress_level'] },
]

const hours = (label, help) => ({ label, help, type: 'number', min: 0, max: 24, step: 'any', unit: 'h' })

export const FIELDS = {
  age: { label: 'Age', help: 'Between 10 and 100.', type: 'number', min: 10, max: 100, step: 1, integer: true },
  gender: { label: 'Gender', type: 'choice', options: GENDERS },
  country: { label: 'Country', help: 'Pick a suggestion or type your own.', type: 'country' },
  academic_level: { label: 'Academic level', type: 'choice', options: ACADEMIC_LEVELS },
  most_used_platform: { label: 'Most used platform', type: 'select', options: PLATFORMS },
  purpose_of_use: { label: 'Purpose of use', type: 'choice', options: PURPOSES },
  avg_daily_usage_hours: hours('Average daily usage', 'Hours per day on your devices. Decimals are fine.'),
  daily_unlocks: { label: 'Daily unlocks', help: 'How many times you unlock your phone in a day.', type: 'number', min: 0, step: 1, integer: true },
  study_hours: hours('Study hours', 'Typical hours of study per day.'),
  physical_activity_hours: hours('Physical activity', 'Hours of movement or exercise per day.'),
  sleep_hours_per_night: hours('Sleep per night', 'Typical hours of sleep.'),
  stress_level: { label: 'Stress level', type: 'choice', options: STRESS_LEVELS },
}

export const EMPTY_FORM = Object.fromEntries(Object.keys(FIELDS).map((k) => [k, '']))

export const display = (name, value) =>
  value === undefined || value === '' ? '—' : `${value}${FIELDS[name].unit ? ' h' : ''}`
