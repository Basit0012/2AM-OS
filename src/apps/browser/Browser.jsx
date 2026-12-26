import { useEffect, useReducer, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LuArrowLeft, LuArrowRight, LuBriefcaseBusiness, LuExternalLink, LuGlobe, LuLock, LuPlus, LuRotateCw, LuSearch, LuX } from 'react-icons/lu'
import { shortcuts } from '../../config/sites'
import { toAddress, toPage } from './address'
import Page from './Page'
import StartPage from './StartPage'
import { current, init, tabsReducer } from './tabsReducer'
import { useFrameTrail } from './useFrameTrail'
import './browser.scss'

/** A tab's name and icon. A page's own title can't be read from outside it. */
function describe({ address }) {
  if (!address) return { title: 'New Tab', icon: LuGlobe }
  const { title, search, status } = toPage(address)
  if (status === 'portfolio') return { title, icon: LuBriefcaseBusiness }
  const shortcut = shortcuts.find(({ url }) => new URL(url).origin === new URL(address).origin)
  return { title: shortcut?.label ?? title, icon: search ? LuSearch : (shortcut?.icon ?? LuGlobe) }
}

/** The text in the address bar when nobody is typing in it. */
function shownAddress({ address }) {
  if (!address) return ''
  const { search } = toPage(address)
  return search ?? address.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default function Browser({ isActive }) {
  const [{ tabs, activeId }, dispatch] = useReducer(tabsReducer, undefined, init)
  const { onFrameLoad, canStepBack, canStepAhead, stepBack, stepAhead } = useFrameTrail()
  const [draft, setDraft] = useState(null) // what is being typed, or null when the bar shows the address
  const barRef = useRef(null)

  const tab = tabs.find(({ id }) => id === activeId)
  const here = current(tab)
  const onStart = !here.address

  // A new tab is ready to type in. Phones keep their keyboard down until it is asked for.
  useEffect(() => {
    if (isActive && onStart && window.matchMedia('(pointer: fine)').matches) barRef.current.focus({ preventScroll: true })
  }, [isActive, onStart, activeId])

  const act = (action) => {
    setDraft(null)
    dispatch(action)
  }
  const go = (typed) => {
    const address = toAddress(typed)
    if (!address) return
    act({ type: 'visit', address })
    barRef.current.blur()
  }

  const inFrame = canStepBack(here.id)
  const aheadInFrame = canStepAhead(here.id)
  const back = () => (inFrame ? stepBack() : act({ type: 'move', by: -1 }))
  const ahead = () => (aheadInFrame ? stepAhead() : act({ type: 'move', by: 1 }))

  return (
    <div className="browser">
      <div className="browser__tabs">
        <AnimatePresence initial={false}>
          {tabs.map((item) => {
            const { title, icon: Icon } = describe(current(item))
            return (
              <motion.div
                key={item.id}
                className="tab"
                data-active={item.id === activeId}
                initial={{ opacity: 0, maxWidth: 0 }}
                animate={{ opacity: 1, maxWidth: 200 }}
                exit={{ opacity: 0, maxWidth: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="tab__name"
                  aria-pressed={item.id === activeId}
                  onClick={() => act({ type: 'select', id: item.id })}
                  onAuxClick={(event) => event.button === 1 && act({ type: 'close', id: item.id })}
                >
                  <Icon aria-hidden />
                  <span>{title}</span>
                </button>
                <button type="button" className="tab__close" aria-label={`Close tab: ${title}`} onClick={() => act({ type: 'close', id: item.id })}>
                  <LuX aria-hidden />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
        <button type="button" className="browser__tool" aria-label="New tab" onClick={() => act({ type: 'new' })}>
          <LuPlus aria-hidden />
        </button>
      </div>

      <div className="browser__bar">
        <button type="button" className="browser__tool" aria-label="Back" disabled={!inFrame && tab.at === 0} onClick={back}>
          <LuArrowLeft aria-hidden />
        </button>
        <button
          type="button"
          className="browser__tool"
          aria-label="Forward"
          disabled={!aheadInFrame && tab.at === tab.visits.length - 1}
          onClick={ahead}
        >
          <LuArrowRight aria-hidden />
        </button>
        <button type="button" className="browser__tool" aria-label="Reload" disabled={onStart} onClick={() => act({ type: 'reload' })}>
          <LuRotateCw aria-hidden />
        </button>
        <form
          className="browser__address"
          onSubmit={(event) => {
            event.preventDefault()
            go(barRef.current.value)
          }}
        >
          {onStart || draft !== null ? <LuSearch aria-hidden /> : <LuLock aria-hidden />}
          <input
            ref={barRef}
            value={draft ?? shownAddress(here)}
            onChange={(event) => setDraft(event.target.value)}
            onFocus={(event) => event.target.select()}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => event.key === 'Escape' && setDraft(null)}
            placeholder="Search Google or type a web address"
            aria-label="Address and search"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="go"
            spellCheck={false}
          />
        </form>
        {here.address?.startsWith('https:') && (
          <a className="browser__tool" href={here.address} target="_blank" rel="noreferrer" aria-label="Open this page in a real tab">
            <LuExternalLink aria-hidden />
          </a>
        )}
      </div>

      <div className="browser__view">
        {tabs.map((item) => {
          const visit = current(item)
          const shown = item.id === activeId
          return visit.address ? (
            <Page key={visit.id} visit={visit} shown={shown} onLoad={onFrameLoad} onGo={go} />
          ) : (
            <StartPage key={visit.id} shown={shown} onGo={go} />
          )
        })}
      </div>
    </div>
  )
}
