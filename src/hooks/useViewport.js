import { useSyncExternalStore } from 'react'

const subscribe = (notify) => {
  window.addEventListener('resize', notify)
  return () => window.removeEventListener('resize', notify)
}

export const MOBILE_WIDTH = 768

export function useViewport() {
  const width = useSyncExternalStore(subscribe, () => window.innerWidth)
  const height = useSyncExternalStore(subscribe, () => window.innerHeight)
  return { width, height, isMobile: width < MOBILE_WIDTH }
}
