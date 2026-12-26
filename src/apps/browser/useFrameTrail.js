import { useCallback, useRef, useState } from 'react'

/**
 * Lets Back and Forward follow links clicked inside a framed page.
 *
 * A page can't see where another site's frame goes, but each link followed there adds one step to this
 * browser tab's own history. So the trail notes which frame took each step. We only step back when the last
 * step belongs to the frame on screen. When in doubt a step is dropped, because one step too many would
 * leave this site.
 */
export function useFrameTrail() {
  const [trail, setTrail] = useState({ back: [], ahead: [] })
  const seen = useRef(new Set())
  const length = useRef(0)
  const stepping = useRef(false)

  const onFrameLoad = useCallback((frame) => {
    const grown = window.history.length - length.current
    length.current = window.history.length
    if (!seen.current.has(frame)) {
      seen.current.add(frame)
      return
    }
    if (stepping.current) {
      stepping.current = false
      return
    }
    setTrail(({ back }) => ({
      back: grown > 0 ? [...back, ...Array(grown).fill(frame)] : back.at(-1) === frame ? back.slice(0, -1) : back,
      ahead: [],
    }))
  }, [])

  const stepBack = () => {
    stepping.current = true
    setTrail(({ back, ahead }) => ({ back: back.slice(0, -1), ahead: [...ahead, back.at(-1)] }))
    window.history.back()
  }
  const stepAhead = () => {
    stepping.current = true
    setTrail(({ back, ahead }) => ({ back: [...back, ahead.at(-1)], ahead: ahead.slice(0, -1) }))
    window.history.forward()
  }

  return {
    onFrameLoad,
    canStepBack: (frame) => trail.back.at(-1) === frame,
    canStepAhead: (frame) => trail.ahead.at(-1) === frame,
    stepBack,
    stepAhead,
  }
}
