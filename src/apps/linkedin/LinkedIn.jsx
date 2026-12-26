import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../../config/profile'
import './linkedin.scss'

const FIRST_SKILLS = 10

/** The LinkedIn profile, readable here. The website asks visitors to sign in first. */
export default function LinkedIn() {
  const [allSkills, setAllSkills] = useState(false)
  const skills = Object.values(profile.skills).flat()
  const shown = allSkills ? skills : skills.slice(0, FIRST_SKILLS)

  return (
    <article className="linkedin">
      <header className="linkedin__header">
        <h1>{profile.fullName}</h1>
        <p className="linkedin__role">{profile.role}</p>
        <p className="linkedin__meta">{profile.location}</p>
        <p className="linkedin__meta">{profile.availability}</p>
        <a className="push-button push-button--primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">
          <FaLinkedinIn aria-hidden />
          Connect on LinkedIn
        </a>
      </header>
      <section>
        <h2>About</h2>
        <p>{profile.about}</p>
        <p>{profile.problemSolving}.</p>
      </section>
      <section>
        <h2>Education</h2>
        {profile.education.map(({ school, degree, period }) => (
          <div className="linkedin__entry" key={school}>
            <h3>{school}</h3>
            <p>{degree}</p>
            <p className="linkedin__meta">{period}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Licences and certificates</h2>
        {profile.certificates.map(({ name, by }) => (
          <div className="linkedin__entry" key={name}>
            <h3>{name}</h3>
            <p className="linkedin__meta">{by}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Skills</h2>
        <p>{shown.join(', ')}</p>
        {!allSkills && (
          <button type="button" className="push-button" onClick={() => setAllSkills(true)}>
            Show all {skills.length} skills
          </button>
        )}
      </section>
    </article>
  )
}
