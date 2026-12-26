import { useEffect, useState } from 'react'

const format = () =>
  new Date()
    .toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .replaceAll(',', '')

export default function Clock() {
  const [now, setNow] = useState(format)

  useEffect(() => {
    // The text only changes once a minute, and React skips the renders in between.
    const timer = setInterval(() => setNow(format()), 1000)
    return () => clearInterval(timer)
  }, [])

  return <time className="menubar__clock">{now}</time>
}
