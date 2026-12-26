import { useEffect, useState } from 'react'
import { profile } from '../../config/profile'
import './mail.scss'

/** A message written here is finished in the visitor's own mail app or in Gmail, so nothing is stored. */
export default function Mail() {
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const text = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const gmail = `https://mail.google.com/mail/?view=cm&to=${profile.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(
      () => setCopied(true),
      () => {},
    )

  return (
    <form className="mail" onSubmit={(event) => event.preventDefault()}>
      <div className="mail__bar">
        <a className="push-button push-button--primary" href={`mailto:${profile.email}?${text}`}>
          Send in mail app
        </a>
        <a className="push-button" href={gmail} target="_blank" rel="noreferrer">
          Send in Gmail
        </a>
      </div>
      <div className="mail__field">
        <span>To:</span>
        <span className="mail__address">{profile.email}</span>
        <button type="button" className="push-button" onClick={copy}>
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <label className="mail__field">
        <span>Subject:</span>
        <input value={subject} onChange={(event) => setSubject(event.target.value)} autoComplete="off" />
      </label>
      <textarea
        aria-label="Message"
        placeholder="Write your message"
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
    </form>
  )
}
