import { useCallback, useEffect, useState } from 'react'
import { profile } from '../../config/profile'
import { loadResume } from './loadResume'
import ResumePages from './ResumePages'
import './resume.scss'

const { resumes, fullName } = profile

function Choice({ label, options, chosen, onChoose }) {
  return (
    <div className="resume__versions" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.id} type="button" aria-pressed={option.id === chosen.id} onClick={() => onChoose(option.id)}>
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default function Resume() {
  const [choice, setChoice] = useState({ role: resumes[0].id, design: resumes[0].designs[0].id })
  const role = resumes.find(({ id }) => id === choice.role)
  const resume = role.designs.find(({ id }) => id === choice.design)
  const [file, setFile] = useState(null) // { source, blob, url }
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    if (failed) return
    let cancelled = false
    loadResume(resume)
      .then((loaded) => !cancelled && setFile({ source: resume.live, ...loaded }))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [resume, failed])

  const current = file?.source === resume.live ? file : null
  const choose = (change) => {
    setFailed(false)
    setChoice((before) => ({ ...before, ...change }))
  }

  return (
    <div className="resume">
      <div className="resume__bar">
        <Choice label="Resume version" options={resumes} chosen={role} onChoose={(id) => choose({ role: id })} />
        <Choice label="Resume design" options={role.designs} chosen={resume} onChoose={(id) => choose({ design: id })} />
        {current && (
          <>
            <a className="push-button" href={current.url} target="_blank" rel="noreferrer" aria-label="Open resume in a new tab">
              Open
            </a>
            <a className="push-button" href={current.url} download={`${fullName} - ${role.label} Resume.pdf`}>
              Download
            </a>
          </>
        )}
      </div>
      {failed ? (
        <div className="app-failed" role="alert">
          <p>The resume couldn’t load. Check your connection, then try again.</p>
          <button type="button" className="push-button" onClick={() => setFailed(false)}>
            Try again
          </button>
        </div>
      ) : current ? (
        <ResumePages key={current.source} blob={current.blob} label={role.label} onFail={fail} />
      ) : (
        <p className="resume__loading" role="status">
          Loading resume…
        </p>
      )}
    </div>
  )
}
