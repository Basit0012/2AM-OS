import { useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/host-grotesk/wght.css'
import { useWindows } from '../../context/windowsContext'
import { asset } from '../../lib/asset'
import './portfolio.scss'

const picture = (name) => asset(`/portfolio/${name}.webp`)

// The same colours these sections have on the site itself.
const sections = [
  { name: 'Projects', colour: 'orange', text: 'Case studies: the problem, the hard part, and what is still missing.' },
  { name: 'Games', colour: 'red', text: 'Four Unity games, with parts you can play on the page.' },
  { name: 'Blender', colour: 'green', text: 'Models you can pick up and turn, and one short night scene.' },
]

const HOP = [
  { transform: 'none' },
  { transform: 'translateY(-16%) rotate(-7deg)', offset: 0.35, easing: 'ease-in' },
  { transform: 'none', offset: 0.7 },
  { transform: 'translateY(-3%)', offset: 0.84 },
  { transform: 'none' },
]
const TOSS = [
  { transform: 'none' },
  { transform: 'translateY(-46%) rotate(200deg) scale(0.86)', offset: 0.5 },
  { transform: 'rotate(360deg)', offset: 0.88 },
  { transform: 'translateY(-4%) rotate(360deg)', offset: 0.94 },
  { transform: 'rotate(360deg)' },
]

/** The scrambled cube. Press it and it solves itself in the air. */
function Cube({ calm }) {
  const ref = useRef(null)
  const [solved, setSolved] = useState(false)
  const press = () => {
    if (calm) return setSolved(!solved)
    if (ref.current.getAnimations().some(({ id }) => id === 'toss')) return
    ref.current.animate(TOSS, { duration: 900, easing: 'cubic-bezier(.4, 0, .3, 1)', id: 'toss' })
    setTimeout(() => setSolved((now) => !now), 430)
  }
  return (
    <button type="button" className="launch__prop launch__prop--cube" onClick={press} aria-label={solved ? 'Scramble the cube' : 'Solve the cube'}>
      <span ref={ref}>
        <img src={picture('cube')} alt="" hidden={solved} draggable={false} />
        <img src={picture('solved')} alt="" hidden={!solved} draggable={false} />
      </span>
    </button>
  )
}

/** Holds the place of the portfolio until it is online. Then `portfolio` in config/sites.js opens the real one. */
export default function Portfolio() {
  const { open } = useWindows()
  const calm = useReducedMotion()
  const hop = ({ currentTarget }) => {
    if (calm || currentTarget.getAnimations().some(({ id }) => id === 'hop')) return
    currentTarget.animate(HOP, { duration: 620, easing: 'ease-out', id: 'hop' })
  }

  const things = {
    A: <img className="launch__prop launch__prop--knight" src={picture('knight')} alt="" onPointerEnter={hop} draggable={false} />,
    // The ring goes round the letter: the whole of it behind, then its near side in front.
    I: (
      <>
        <img className="launch__prop launch__prop--ring is-behind" src={picture('ring')} alt="" draggable={false} />
        <img className="launch__prop launch__prop--ring" src={picture('ring-front')} alt="" draggable={false} />
      </>
    ),
    T: <Cube calm={calm} />,
  }

  return (
    <div className="launch">
      <header className="launch__hero">
        <h2 className="launch__name" aria-label="Basit">
          {[...'BASIT'].map((letter, index) => (
            <span key={letter} className="launch__letter" style={{ '--i': index }}>
              <span className="launch__cut" aria-hidden>
                <i>{letter}</i>
              </span>
              {things[letter]}
            </span>
          ))}
        </h2>
        <div className="launch__foot">
          <p>
            My new site isn’t open yet.
            <br />
            On launch day, it opens right here.
          </p>
          <div className="launch__actions">
            <button type="button" onClick={() => open('projects')}>
              See my projects
            </button>
            <button type="button" className="is-quiet" onClick={() => open('resume')}>
              Read my resume
            </button>
          </div>
        </div>
      </header>
      <ul className="launch__sections" aria-label="What will be on it">
        {sections.map(({ name, colour, text }) => (
          <li key={name} data-colour={colour}>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
