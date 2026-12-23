// Simple rules on the submitted answers. Not model output and not a diagnosis.
export function getSuggestions(d) {
  const list = [
    d.sleep_hours_per_night < 7
      ? { title: 'Protect your sleep', text: 'Try a consistent bedtime and leave a little more time for rest.' }
      : { title: 'Keep a steady sleep routine', text: 'Going to bed and waking at similar times helps keep it consistent.' },
    d.avg_daily_usage_hours >= 4 || d.daily_unlocks >= 80
      ? { title: 'Take screen breaks', text: 'Try phone-free blocks, or mute notifications that can wait.' }
      : { title: 'Stay mindful of screen time', text: 'Regular pauses from devices are useful at any usage level.' },
    d.physical_activity_hours < 0.5
      ? { title: 'Add some movement', text: 'A short daily walk or stretch is an easy place to start.' }
      : { title: 'Keep moving', text: 'Keep physical activity part of your daily routine.' },
    { title: 'Balance study and leisure', text: 'Plan breaks and free time alongside your study hours.' },
  ]
  if (d.stress_level === 'High' || d.stress_level === 'Very High') {
    list.push({ title: 'Share the load', text: 'When stress stays high, talking to someone you trust or a counsellor can help.' })
  }
  return list
}
