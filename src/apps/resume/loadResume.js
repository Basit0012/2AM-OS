import { asset } from '../../lib/asset'

const TIMEOUT = 8000
const loads = new Map()

async function fetchPdf(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  const bytes = await response.arrayBuffer()
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') throw new Error(`${url} is not a PDF`)
  return new Blob([bytes], { type: 'application/pdf' })
}

async function load({ live, copy }) {
  const blob = await fetchPdf(live).catch(() => fetchPdf(asset(copy)))
  return { blob, url: URL.createObjectURL(blob) }
}

/** The newest resume from the portfolio's repo, or the copy kept on this site when that can't be reached. */
export function loadResume(resume) {
  if (!loads.has(resume.copy)) {
    const loading = load(resume)
    loads.set(resume.copy, loading)
    loading.catch(() => loads.delete(resume.copy)) // so that trying again starts over
  }
  return loads.get(resume.copy)
}
