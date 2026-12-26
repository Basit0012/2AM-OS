import { useCallback, useEffect, useState } from 'react'
import { profile } from '../../config/profile'
import { loadResume } from './loadResume'
import ResumePages from './ResumePages'
import './resume.scss'

const { resumes, fullName } = profile

export default function Resume() {
  const [resume, setResume] = useState(resumes[0])
  const [file, setFile] = useState(null) // { id, blob, url }
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    if (failed) return
    let cancelled = false
    loadResume(resume)
      .then((loaded) => !cancelled && setFile({ id: resume.id, ...loaded }))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [resume, failed])

  const current = file?.id === resume.id ? file : null
  const choose = (version) => {
    setFailed(false)
    setResume(version)
  }

  return (
    <div className="resume">
      <div className="resume__bar">
        <div className="resume__versions" role="group" aria-label="Resume version">
          {resumes.map((version) => (
            <button
              key={version.id}
              type="button"
              aria-pressed={version.id === resume.id}
              onClick={() => choose(version)}
            >
              {version.label}
            </button>
          ))}
        </div>
        {current && (
          <>
            <a className="push-button" href={current.url} target="_blank" rel="noreferrer" aria-label="Open resume in a new tab">
              Open
            </a>
            <a className="push-button" href={current.url} download={`${fullName} - ${resume.label} Resume.pdf`}>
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
        <ResumePages key={current.id} blob={current.blob} label={resume.label} onFail={fail} />
      ) : (
        <p className="resume__loading" role="status">
          Loading resume…
        </p>
      )}
    </div>
  )
}
