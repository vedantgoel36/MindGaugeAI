import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

export function useCountUp(target) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (reduced) return
    const controls = animate(0, target, { duration: 1.4, ease: 'easeOut', onUpdate: setValue })
    return () => controls.stop()
  }, [target, reduced])
  return reduced ? target : value
}
