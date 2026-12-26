import { places } from '../../config/places'

const words = (line) => {
  if (typeof line === 'string') return line
  if (line.heading) return line.heading
  if (line.quote) return `${line.quote} ${line.says}`
  if (line.places) return places.map(({ name }) => name).join(', ')
  return (line.list ?? line.seen ?? line.posters ?? []).flat().join(', ')
}

/** The grey line under a note's title in the list. */
export const preview = (lines) => words(lines.find((line) => !line.heading))

export const find = (notes, typed) => {
  const wanted = typed.trim().toLowerCase()
  if (!wanted) return notes
  return notes.filter(({ title, lines }) => [title, ...lines.map(words)].join(' ').toLowerCase().includes(wanted))
}
