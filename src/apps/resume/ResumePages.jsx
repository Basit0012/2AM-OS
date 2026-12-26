import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import { renderPage } from './renderPage'

GlobalWorkerOptions.workerSrc = workerUrl

const MAX_WIDTH = 900
const GUTTER = 16

/**
 * Draws the PDF itself rather than handing it to the browser's viewer,
 * which phones and some browsers don't let you scroll inside a page.
 */
export default function ResumePages({ blob, label, onFail }) {
  const scrollRef = useRef(null)
  const sheetsRef = useRef(null)
  const [pdf, setPdf] = useState(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    let task
    let cancelled = false
    blob
      .arrayBuffer()
      .then((data) => {
        if (cancelled) return
        task = getDocument({ data })
        return task.promise.then((loaded) => !cancelled && setPdf(loaded))
      })
      .catch(() => !cancelled && onFail())
    return () => {
      cancelled = true
      task?.destroy()
    }
  }, [blob, onFail])

  // Redraw once a resize settles, so the text stays sharp at every size.
  useEffect(() => {
    let timer
    const observer = new ResizeObserver(([entry]) => {
      clearTimeout(timer)
      timer = setTimeout(() => setWidth(Math.min(MAX_WIDTH, Math.floor(entry.contentRect.width) - GUTTER * 2)), 80)
    })
    observer.observe(scrollRef.current)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!pdf || width <= 0) return
    let cancelled = false
    Promise.all(Array.from({ length: pdf.numPages }, (_, index) => renderPage(pdf, index + 1, width)))
      .then((sheets) => !cancelled && sheetsRef.current.replaceChildren(...sheets))
      .catch(() => !cancelled && onFail())
    return () => {
      cancelled = true
    }
  }, [pdf, width, onFail])

  return (
    <div className="resume__pages" ref={scrollRef} tabIndex={0} role="region" aria-label={`${label} resume`}>
      <div ref={sheetsRef} />
    </div>
  )
}
