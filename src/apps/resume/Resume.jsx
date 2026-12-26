import { useState } from 'react'
import { profile } from '../../config/profile'
import { asset } from '../../lib/asset'
import './resume.scss'

const { resumes, fullName } = profile

export default function Resume() {
  const [resume, setResume] = useState(resumes[0])
  const file = asset(resume.file)

  return (
    <div className="resume">
      <div className="resume__bar">
        <div className="resume__versions" role="group" aria-label="Resume version">
          {resumes.map((version) => (
            <button
              key={version.id}
              type="button"
              aria-pressed={version.id === resume.id}
              onClick={() => setResume(version)}
            >
              {version.label}
            </button>
          ))}
        </div>
        <a className="push-button" href={file} target="_blank" rel="noreferrer" aria-label="Open resume in a new tab">
          Open
        </a>
        <a className="push-button" href={file} download={`${fullName} - ${resume.label} Resume.pdf`}>
          Download
        </a>
      </div>
      <iframe
        key={resume.id}
        src={`${file}#view=FitH&toolbar=0&navpanes=0`}
        title={`${resume.label} resume`}
      />
    </div>
  )
}
