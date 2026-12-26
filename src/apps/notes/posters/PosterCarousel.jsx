import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Poster from './Poster'

const TILT = 11 // degrees a poster leans towards the mouse
const SWIPE = 36 // px

/** Leans a poster towards the mouse. */
const lean = (event) => {
  if (event.pointerType !== 'mouse') return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--lean-y', `${((event.clientX - left) / width - 0.5) * TILT * 2}deg`)
  event.currentTarget.style.setProperty('--lean-x', `${(0.5 - (event.clientY - top) / height) * TILT * 2}deg`)
}
const settle = ({ currentTarget }) => {
  currentTarget.style.removeProperty('--lean-x')
  currentTarget.style.removeProperty('--lean-y')
}

/** Places to the left (below 0) or right of the front. The row is a loop, so it is always balanced. */
const placeOf = (index, front, count) => {
  const half = Math.floor((count - 1) / 2)
  return ((index - front + half + count) % count) - half
}

/** Where a poster stands: `side` steps from the front, closer together the further out it is. */
const stand = (side) => ({
  '--x': side / (1 + 0.14 * Math.max(0, Math.abs(side) - 1)),
  '--back': Math.abs(side),
  '--turn': Math.max(-1, Math.min(1, -side)),
})

/**
 * Posters in a 3D row. Clicking one brings it to the front, and so does swiping.
 * With `onTick`, clicking the front one stamps it as seen, and `all` is said once every one is stamped.
 */
export default function PosterCarousel({ names, all, seen, onTick }) {
  const [front, setFront] = useState(Math.floor((names.length - 1) / 2))
  const swipe = useRef({ from: null, moved: false })
  const done = Boolean(onTick) && names.every((name) => seen.has(name))
  const turn = (by) => setFront((front + by + names.length) % names.length)

  const release = (event) => {
    const { from } = swipe.current
    swipe.current.from = null
    if (from === null) return
    const distance = event.clientX - from
    swipe.current.moved = Math.abs(distance) > SWIPE
    if (swipe.current.moved) turn(distance > 0 ? -1 : 1)
  }

  // A swipe ends in a click too, and neither that nor a click on a poster further back should stamp anything.
  const click = (event, index) => {
    const swiped = swipe.current.moved
    swipe.current.moved = false
    if (!swiped && index === front) return
    event.preventDefault()
    if (!swiped) setFront(index)
  }

  return (
    <div className="carousel">
      <div
        className="carousel__stage"
        data-done={done}
        onPointerDown={(event) => (swipe.current = { from: event.clientX, moved: false })}
        onPointerUp={release}
        onPointerCancel={() => (swipe.current.from = null)}
      >
        {names.map((name, index) => {
          const stamped = Boolean(onTick) && seen.has(name)
          const Spot = onTick ? 'label' : 'button'
          return (
            <Spot
              key={name}
              type={onTick ? undefined : 'button'}
              aria-label={onTick ? undefined : name}
              className="carousel__spot"
              data-front={index === front}
              style={{ ...stand(placeOf(index, front, names.length)), '--order': index }}
              onClick={(event) => event.target.tagName !== 'INPUT' && click(event, index)}
              onPointerMove={lean}
              onPointerLeave={settle}
            >
              {onTick && (
                <input type="checkbox" aria-label={`${name}, seen`} checked={stamped} onChange={() => onTick(name)} onFocus={() => setFront(index)} />
              )}
              <span className="carousel__card">
                <Poster name={name} />
                <AnimatePresence>
                  {stamped && (
                    <motion.span
                      className="carousel__stamp"
                      aria-hidden
                      initial={{ opacity: 0, scale: 2.4, rotate: -30 }}
                      animate={{ opacity: 1, scale: 1, rotate: -14 }}
                      exit={{ opacity: 0, scale: 1.2 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                    >
                      Seen
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </Spot>
          )
        })}
      </div>
      {onTick && (
        <div role="status" className="carousel__answer">
          <AnimatePresence>
            {done && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                {all}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
