import Places from './places/Places'
import PosterCarousel from './posters/PosterCarousel'

/** One line of a note. src/config/notes.js lists the kinds. */
export default function NoteLine({ line, seen, onTick, onOpen }) {
  if (typeof line === 'string') return <p>{line}</p>
  if (line.heading) return <h2>{line.heading}</h2>
  if (line.quote) {
    return (
      <blockquote>
        <p lang="hi">{line.quote}</p>
        <p>{line.says}</p>
      </blockquote>
    )
  }
  if (line.open) {
    return (
      <button type="button" className="push-button" onClick={() => onOpen(line.open)}>
        {line.label}
      </button>
    )
  }
  if (line.places) return <Places onOpen={onOpen} />
  if (line.posters) return <PosterCarousel names={line.posters} />
  if (line.seen) return <PosterCarousel names={line.seen} all={line.all} seen={seen} onTick={onTick} />
  return (
    <ul className="note-list">
      {line.list.map((item) => {
        const [name, aside] = [item].flat()
        return (
          <li key={name}>
            {name}
            {aside && <span>{aside}</span>}
          </li>
        )
      })}
    </ul>
  )
}
