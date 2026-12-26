import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BsChevronLeft, BsChevronRight, BsPauseFill, BsPlayFill } from 'react-icons/bs'
import { photos } from '../../../config/photos'
import { places } from '../../../config/places'
import { asset } from '../../../lib/asset'
import { scenes } from './scenes'
import './places.scss'

const STOP = 3400 // ms at each place while travelling
const glide = { type: 'spring', stiffness: 90, damping: 19 }

// Near layers come from further away, so the scene unfolds as it arrives.
const layer = {
  enter: ({ way, depth }) => ({ x: `${way * depth * 22}%` }),
  here: { x: '0%', transition: glide },
}
const scene = {
  enter: ({ way }) => ({ x: `${way * 100}%` }),
  here: { x: '0%', transition: glide },
  leave: ({ way }) => ({ x: `${way * -35}%`, opacity: 0.2, transition: glide }),
}
const letter = {
  enter: { y: '110%' },
  here: (index) => ({ y: '0%', transition: { type: 'spring', stiffness: 260, damping: 20, delay: 0.18 + index * 0.028 } }),
}
const still = { enter: { opacity: 0 }, here: { opacity: 1 }, leave: { opacity: 0 } }

export default function Places({ onOpen }) {
  const reducedMotion = useReducedMotion()
  const stageRef = useRef(null)
  const [{ at, way }, setStop] = useState({ at: 0, way: 1 })
  const [travelling, setTravelling] = useState(false)
  const place = places[at]

  const go = (to) => setStop({ at: (to + places.length) % places.length, way: to < at ? -1 : 1 })
  const visit = (to) => {
    setTravelling(false)
    go(to)
  }

  useEffect(() => {
    if (!travelling) return
    const last = at === places.length - 1
    const timer = setTimeout(() => (last ? setTravelling(false) : setStop({ at: at + 1, way: 1 })), STOP)
    return () => clearTimeout(timer)
  }, [travelling, at])

  const travel = () => {
    if (!travelling && at === places.length - 1) setStop({ at: 0, way: -1 })
    setTravelling(!travelling)
  }

  const look = (event) => {
    if (event.pointerType !== 'mouse' || reducedMotion) return
    const stage = stageRef.current
    const { left, width } = stage.getBoundingClientRect()
    stage.style.setProperty('--look', (0.5 - (event.clientX - left) / width).toFixed(3))
  }

  return (
    <div className="places">
      <div
        ref={stageRef}
        className="places__stage"
        onPointerMove={look}
        onPointerLeave={() => stageRef.current.style.setProperty('--look', 0)}
      >
        <AnimatePresence initial={false} custom={{ way }}>
          <motion.div
            key={place.id}
            className="places__scene"
            style={{ background: scenes[place.id].sky }}
            custom={{ way }}
            variants={reducedMotion ? still : scene}
            initial="enter"
            animate="here"
            exit="leave"
          >
            {scenes[place.id].layers.map((art, index) => (
              <motion.div key={index} className="places__layer" custom={{ way, depth: index }} variants={reducedMotion ? {} : layer}>
                <svg viewBox="0 0 180 100" preserveAspectRatio="xMidYMax slice" style={{ '--depth': index + 1 }} aria-hidden>
                  {art}
                </svg>
              </motion.div>
            ))}
            <h2 className="places__name" aria-label={place.name} style={{ '--size': `${Math.min(13.5, 120 / place.name.length)}cqw` }}>
              {[...place.name].map((character, index) => (
                <span key={index} aria-hidden>
                  <motion.span custom={index} variants={reducedMotion ? {} : letter}>
                    {character}
                  </motion.span>
                </span>
              ))}
            </h2>
            {place.photos && (
              <div className="places__pins">
                {place.photos.map((id, index) => (
                  <motion.button
                    key={id}
                    type="button"
                    aria-label={`${photos.find((photo) => photo.id === id).caption}. Open Photos`}
                    onClick={() => onOpen('photos')}
                    initial={reducedMotion ? false : { y: -160, rotate: 30 }}
                    animate={{ y: 0, rotate: [-7, 4, -3][index] }}
                    whileHover={reducedMotion ? undefined : { scale: 1.12, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 170, damping: 15, delay: reducedMotion ? 0 : 0.45 + index * 0.13 }}
                  >
                    <img src={asset(`/photos/${id}.webp`)} alt="" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <button type="button" className="places__step" aria-label="Previous place" onClick={() => visit(at - 1)}>
          <BsChevronLeft />
        </button>
        <button type="button" className="places__step places__step--next" aria-label="Next place" onClick={() => visit(at + 1)}>
          <BsChevronRight />
        </button>
      </div>

      <p className="places__line" aria-live={travelling ? 'off' : 'polite'}>
        {place.line}
      </p>
      <ol className="places__route">
        {places.map(({ id, name }, index) => (
          <li key={id} data-passed={index <= at}>
            <button type="button" aria-label={name} aria-current={index === at || undefined} onClick={() => visit(index)}>
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="push-button places__travel" onClick={travel}>
        {travelling ? <BsPauseFill aria-hidden /> : <BsPlayFill aria-hidden />}
        {travelling ? 'Stop here' : 'Travel through them all'}
      </button>
    </div>
  )
}
