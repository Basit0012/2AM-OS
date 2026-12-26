import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile } from '../../config/profile'
import { useWindows } from '../../context/windowsContext'
import { complete, runCommand, welcome } from './commands'
import './terminal.scss'

const Prompt = () => <span className="terminal__prompt">{profile.handle}@macbook ~ %</span>

export default function Terminal({ isActive }) {
  const { open } = useWindows()
  const [entries, setEntries] = useState(() => [{ id: 0, output: welcome() }])
  const [line, setLine] = useState('')
  // How far back in the history we are: 0 is the line being typed.
  const [recall, setRecall] = useState(0)
  const nextId = useRef(1)
  const history = useRef([])
  const inputRef = useRef(null)
  const screenRef = useRef(null)

  useEffect(() => {
    if (isActive) inputRef.current.focus({ preventScroll: true })
  }, [isActive])

  useLayoutEffect(() => {
    screenRef.current.scrollTop = screenRef.current.scrollHeight
  }, [entries])

  const clear = () => setEntries([])

  const submit = (event) => {
    event.preventDefault()
    const command = line.trim()
    if (command) history.current.push(command)
    setLine('')
    setRecall(0)
    if (command === 'clear') return clear()
    const result = runCommand(command, { open })
    const id = nextId.current++
    setEntries((current) => [...current, { id, command: line, ...result }])
  }

  const goBack = (steps) => {
    const next = Math.min(Math.max(steps, 0), history.current.length)
    setRecall(next)
    setLine(next === 0 ? '' : history.current.at(-next))
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowUp') goBack(recall + 1)
    else if (event.key === 'ArrowDown') goBack(recall - 1)
    else if (event.key === 'l' && event.ctrlKey) clear()
    // An empty line lets Tab move focus on, so the keyboard is never trapped here.
    else if (event.key === 'Tab' && !event.shiftKey && line) setLine(complete(line) ?? line)
    else return
    event.preventDefault()
  }

  const focusInput = () => {
    // Leave the focus alone when the click was the end of a text selection.
    if (!window.getSelection().toString()) inputRef.current.focus({ preventScroll: true })
  }

  return (
    <div className="terminal" ref={screenRef} onClick={focusInput}>
      <div role="log" aria-label="Terminal output">
        {entries.map(({ id, command, output, failed }) => (
          <div key={id} className="terminal__entry">
            {command !== undefined && (
              <p>
                <Prompt /> {command}
              </p>
            )}
            {output && <pre className={failed ? 'terminal__error' : undefined}>{output}</pre>}
          </div>
        ))}
      </div>
      <form className="terminal__line" onSubmit={submit}>
        <Prompt />
        <input
          ref={inputRef}
          value={line}
          onChange={(event) => setLine(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
