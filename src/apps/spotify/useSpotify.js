import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'

const API = 'https://open.spotify.com/embed/iframe-api/v1'
const TIMEOUT = 12_000
let loading = null

/** Spotify's own script for steering its player. It calls `onSpotifyIframeApiReady` once it is there. */
function loadApi() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const fail = () => {
      loading = null // so that trying again starts over
      script.remove()
      reject(new Error('Spotify did not load'))
    }
    const timer = setTimeout(fail, TIMEOUT)
    window.onSpotifyIframeApiReady = (api) => {
      clearTimeout(timer)
      resolve(api)
    }
    script.src = API
    script.onerror = fail
    document.body.append(script)
  })
  return loading
}

/**
 * Spotify's player, drawn inside the element that holds `hostRef`.
 * `status` is loading, ready, starting, playing, paused or offline. Times are in seconds.
 */
export function useSpotify({ first, onEnd }) {
  const hostRef = useRef(null)
  const player = useRef(null)
  const wanted = useRef(null) // a song picked before the player was ready
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState('loading')
  const [progress, setProgress] = useState({ time: 0, length: 0 })
  const ended = useEffectEvent(onEnd)
  const firstSong = useEffectEvent(() => first)

  useEffect(() => {
    let cancelled = false
    let made = null
    let finished = false

    const update = ({ data }) => {
      const time = data.position / 1000
      const length = data.duration / 1000
      const atEnd = length > 0 && time >= length - 0.25
      setProgress({ time, length })
      // Spotify doesn't say when a song is over, only that it has reached its length, and it says so more than once.
      if (atEnd) {
        if (!finished) ended()
        finished = true
        return
      }
      finished = false
      if (!data.isPaused) setStatus(data.isBuffering ? 'starting' : 'playing')
      else setStatus((before) => (before === 'playing' ? 'paused' : before))
    }

    loadApi().then(
      (api) => {
        if (cancelled) return
        const target = document.createElement('div')
        hostRef.current.append(target)
        api.createController(target, { uri: firstSong(), width: '100%', height: '100%', theme: 'dark' }, (controller) => {
          if (cancelled) return controller.destroy()
          made = controller
          controller.addListener('ready', () => {
            player.current = controller
            setStatus((before) => (before === 'loading' ? 'ready' : before))
            if (wanted.current) {
              controller.loadUri(wanted.current)
              controller.play()
              wanted.current = null
            }
          })
          controller.addListener('playback_update', update)
        })
      },
      () => !cancelled && setStatus('offline'),
    )
    // Closing the window takes the player with it.
    return () => {
      cancelled = true
      player.current = null
      made?.destroy()
    }
  }, [attempt])

  const controls = useMemo(
    () => ({
      load: (uri) => {
        setProgress({ time: 0, length: 0 })
        setStatus('starting')
        if (!player.current) {
          wanted.current = uri
          return
        }
        player.current.loadUri(uri)
        player.current.play()
      },
      resume: () => player.current?.resume(),
      pause: () => player.current?.pause(),
      seek: (seconds) => {
        setProgress((before) => ({ ...before, time: seconds }))
        player.current?.seek(seconds)
      },
      retry: () => {
        setStatus('loading')
        setAttempt((before) => before + 1)
      },
    }),
    [],
  )

  return { hostRef, status, progress, controls }
}
