import '@fontsource/anton/latin-400.css'
import { posters } from './art'

const LEADING = 1.06

/** Anton's capitals are a bit under half as wide as they are tall. */
const fit = (line, largest) => Math.min(largest, 86 / (line.length * 0.47))

/** A small poster, drawn for this site. `name` is the movie, series or comedian. */
export default function Poster({ name }) {
  const { ground, ink, title, top = false, largest = 30, art } = posters[name]
  const sizes = title.map((line) => fit(line, largest))
  const below = (index) => sizes.slice(0, index).reduce((sum, size) => sum + size * LEADING, 0)
  const start = top ? 6 : 143 - below(sizes.length)
  return (
    <svg className="poster" viewBox="0 0 100 150" aria-hidden>
      <rect width="100" height="150" fill={ground} />
      {art}
      {title.map((line, index) => (
        <text key={line} x="50" y={start + below(index) + sizes[index] * 0.96} fontSize={sizes[index]} fill={ink} textAnchor="middle">
          {line}
        </text>
      ))}
    </svg>
  )
}
