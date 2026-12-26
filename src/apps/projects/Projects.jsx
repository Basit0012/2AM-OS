import { useState } from 'react'
import { motion } from 'motion/react'
import { BsCodeSlash, BsController, BsFolder2, BsGithub } from 'react-icons/bs'
import { projects } from '../../config/profile'
import { asset } from '../../lib/asset'
import './projects.scss'

const GROUPS = [
  { id: 'all', label: 'All projects', icon: BsFolder2, items: projects },
  { id: 'software', label: 'Software', icon: BsCodeSlash },
  { id: 'games', label: 'Games', icon: BsController },
].map((group) => ({ ...group, items: group.items ?? projects.filter((project) => project.group === group.id) }))

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

function Project({ project }) {
  const [coverFailed, setCoverFailed] = useState(false)

  return (
    <motion.li className="project" variants={itemVariants}>
      <div className="project__cover">
        {project.image && !coverFailed ? (
          <img src={asset(project.image)} alt="" onError={() => setCoverFailed(true)} />
        ) : (
          <BsGithub aria-hidden />
        )}
      </div>
      <div className="project__heading">
        <h2>{project.title}</h2>
        <span>{project.period}</span>
      </div>
      <p className="project__description">{project.description}</p>
      <p className="project__tags">{project.tags.join(', ')}</p>
      {(project.demo || project.repo) && (
        <div className="project__links">
          {project.demo && (
            <a className="push-button" href={project.demo} target="_blank" rel="noreferrer">
              {project.demoLabel ?? 'Live demo'}
            </a>
          )}
          {project.repo && (
            <a className="push-button" href={project.repo} target="_blank" rel="noreferrer">
              Code
            </a>
          )}
        </div>
      )}
    </motion.li>
  )
}

export default function Projects() {
  const [groupId, setGroupId] = useState('all')
  // The first list waits for the window to land. Later ones appear at once.
  const [switched, setSwitched] = useState(false)
  const { items } = GROUPS.find((group) => group.id === groupId)

  const choose = (id) => {
    setSwitched(true)
    setGroupId(id)
  }

  return (
    <div className="projects">
      <div className="projects__layout">
        <div className="projects__sidebar" role="group" aria-label="Show">
          {GROUPS.map((group) => {
            const Icon = group.icon
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={group.id === groupId}
                onClick={() => choose(group.id)}
              >
                <Icon aria-hidden />
                {group.label}
                <span>{group.items.length}</span>
              </button>
            )
          })}
        </div>
        <div className="projects__scroll" key={groupId}>
          <motion.ul
            className="projects__grid"
            initial="hidden"
            animate="shown"
            transition={{ delayChildren: switched ? 0 : 0.3, staggerChildren: 0.05 }}
          >
            {items.map((project) => (
              <Project key={project.id} project={project} />
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  )
}
