import { TextLayer } from 'pdfjs-dist/legacy/build/pdf.mjs'

/** Draws one PDF page `width` px wide, with text that can be selected and links that work. */
export async function renderPage(pdf, number, width) {
  const page = await pdf.getPage(number)
  const scale = width / page.getViewport({ scale: 1 }).width
  const viewport = page.getViewport({ scale })
  const ratio = Math.max(2, Math.min(window.devicePixelRatio, 3)) // never below 2, so small print stays sharp

  const sheet = document.createElement('div')
  sheet.className = 'resume__sheet'
  sheet.style.width = `${width}px`
  sheet.style.height = `${viewport.height}px`
  sheet.style.setProperty('--total-scale-factor', scale)

  const canvas = document.createElement('canvas')
  canvas.width = Math.floor(width * ratio)
  canvas.height = Math.floor(viewport.height * ratio)
  canvas.setAttribute('aria-hidden', 'true') // the text layer is what screen readers read

  const text = document.createElement('div')
  text.className = 'resume__text'
  sheet.append(canvas, text)

  const [annotations] = await Promise.all([
    page.getAnnotations(),
    page.render({ canvas, viewport, transform: [ratio, 0, 0, ratio, 0, 0] }).promise,
    new TextLayer({ textContentSource: page.streamTextContent(), container: text, viewport }).render(),
  ])

  for (const { subtype, url, rect } of annotations) {
    if (subtype !== 'Link' || !url) continue
    const [x1, y1] = viewport.convertToViewportPoint(rect[0], rect[1])
    const [x2, y2] = viewport.convertToViewportPoint(rect[2], rect[3])
    const link = document.createElement('a')
    Object.assign(link, { className: 'resume__link', href: url, target: '_blank', rel: 'noreferrer' })
    link.setAttribute('aria-label', url.replace(/^(https?:\/\/|mailto:)/, ''))
    link.style.left = `${Math.min(x1, x2)}px`
    link.style.top = `${Math.min(y1, y2)}px`
    link.style.width = `${Math.abs(x2 - x1)}px`
    link.style.height = `${Math.abs(y2 - y1)}px`
    sheet.append(link)
  }
  return sheet
}
