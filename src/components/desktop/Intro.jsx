import { motion } from 'motion/react'
import { profile } from '../../config/profile'
import { useWindows } from '../../context/windowsContext'

/** Who this is, written straight onto the wallpaper. Windows open over it. */
export default function Intro({ ready }) {
  const { open } = useWindows()

  return (
    <motion.section
      className="intro"
      aria-label={`About ${profile.fullName}`}
      initial={false}
      animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
      transition={{ duration: ready ? 0.9 : 0, delay: ready ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      <h1>{profile.name}</h1>
      <p className="intro__role">
        {profile.role} from {profile.location.split(',')[0]}
      </p>
      <p className="intro__status">{profile.availability}</p>
      <div className="intro__actions">
        <button type="button" className="push-button push-button--primary" onClick={() => open('projects')}>
          See projects
        </button>
        <button type="button" className="push-button" onClick={() => open('resume')}>
          View resume
        </button>
      </div>
    </motion.section>
  )
}
