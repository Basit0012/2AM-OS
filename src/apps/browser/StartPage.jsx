import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { LuSearch } from 'react-icons/lu'
import { shortcuts } from '../../config/sites'
import { asset } from '../../lib/asset'

const time = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

const listVariants = { shown: { transition: { delayChildren: 0.1, staggerChildren: 0.035 } } }
const tileVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 360, damping: 24 } },
}

export default function StartPage({ shown, onGo }) {
  const [now, setNow] = useState(time)
  const [words, setWords] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setNow(time()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="browser__page start" hidden={!shown} style={{ backgroundImage: `url(${asset('/browser-start.webp')})` }}>
      <p className="start__time">{now}</p>
      <form
        className="start__search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          onGo(words)
        }}
      >
        <LuSearch aria-hidden />
        <input
          value={words}
          onChange={(event) => setWords(event.target.value)}
          placeholder="Search Google"
          aria-label="Search Google"
          autoComplete="off"
          enterKeyHint="search"
        />
      </form>
      <motion.ul className="start__sites" variants={listVariants} initial="hidden" animate="shown">
        {shortcuts.map(({ label, url, icon: Icon, color, ink }) => (
          <motion.li key={url} variants={tileVariants}>
            <button type="button" onClick={() => onGo(url)}>
              <span style={{ background: color, color: ink }}>
                <Icon aria-hidden />
              </span>
              {label}
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
