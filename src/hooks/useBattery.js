import { useEffect, useState } from 'react'

/** The device's battery as { percent, charging }, kept up to date. Null where the browser doesn't share it. */
export function useBattery() {
  const [battery, setBattery] = useState(null)

  useEffect(() => {
    let source
    let cancelled = false
    const read = () => setBattery({ percent: Math.round(source.level * 100), charging: source.charging })

    navigator.getBattery?.().then(
      (found) => {
        if (cancelled) return
        source = found
        source.addEventListener('levelchange', read)
        source.addEventListener('chargingchange', read)
        read()
      },
      () => {},
    )
    return () => {
      cancelled = true
      source?.removeEventListener('levelchange', read)
      source?.removeEventListener('chargingchange', read)
    }
  }, [])

  return battery
}
