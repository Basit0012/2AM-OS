import { lazy, Suspense, useState } from 'react'
import { LuExternalLink } from 'react-icons/lu'
import { toPage, toYoutubeAddress } from './address'

const Portfolio = lazy(() => import('./Portfolio'))

// Pages can run and open tabs of their own, but can't take over the tab this site is in.
const SANDBOX =
  'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads allow-pointer-lock allow-presentation'

function Notice({ title, children, address, action = 'Open in a real tab' }) {
  return (
    <div className="browser__notice">
      <h2>{title}</h2>
      <p>{children}</p>
      {address && (
        <a className="push-button push-button--primary" href={address} target="_blank" rel="noreferrer">
          {action}
        </a>
      )}
    </div>
  )
}

/** YouTube keeps its own site out of other sites, but lets them play its videos. */
function YoutubePage({ address, onGo }) {
  const [link, setLink] = useState('')
  const [wrong, setWrong] = useState(false)
  return (
    <div className="browser__notice">
      <h2>Play a YouTube video</h2>
      <p>YouTube doesn’t let its full site open in here, but any video or playlist link plays.</p>
      <form
        className="browser__video"
        onSubmit={(event) => {
          event.preventDefault()
          const video = toYoutubeAddress(link)
          if (video) onGo(video)
          else setWrong(true)
        }}
      >
        <input
          value={link}
          onChange={(event) => {
            setLink(event.target.value)
            setWrong(false)
          }}
          placeholder="Paste a video link"
          aria-label="YouTube video link"
          aria-invalid={wrong}
          aria-describedby="youtube-help"
          autoComplete="off"
          enterKeyHint="go"
          inputMode="url"
          spellCheck={false}
        />
        <button type="submit" className="push-button push-button--primary">
          Play
        </button>
      </form>
      <p id="youtube-help" role="status" className="browser__help">
        {wrong ? 'That isn’t a video link. On YouTube, press Share, then Copy link.' : 'To find one, open YouTube, press Share, then Copy link.'}
      </p>
      <a className="push-button" href={address} target="_blank" rel="noreferrer">
        Open YouTube in a real tab
      </a>
    </div>
  )
}

/** One visited address. It stays mounted while its tab is in the background, so nothing in it is lost. */
export default function Page({ visit, shown, onLoad, onGo }) {
  const [loaded, setLoaded] = useState(false)
  const page = toPage(visit.address)

  if (page.status === 'portfolio') {
    return (
      <div className="browser__page" hidden={!shown}>
        <Suspense fallback={null}>
          <Portfolio />
        </Suspense>
      </div>
    )
  }
  if (page.status === 'here') {
    return (
      <div className="browser__page" hidden={!shown}>
        <Notice title="You’re already here">
          A Contexa OS inside a browser inside Contexa OS. One is plenty, or your laptop’s fan becomes the main feature.
        </Notice>
      </div>
    )
  }
  if (page.status === 'youtube') {
    return (
      <div className="browser__page" hidden={!shown}>
        <YoutubePage address={visit.address} onGo={onGo} />
      </div>
    )
  }
  if (page.status === 'refused') {
    return (
      <div className="browser__page" hidden={!shown}>
        <Notice title={`${page.site} won’t open in here`} address={visit.address}>
          It doesn’t allow other sites to show it. It opens fine in a tab of its own.
        </Notice>
      </div>
    )
  }
  return (
    <div className="browser__page" hidden={!shown}>
      <div className="browser__progress" data-done={loaded} />
      {!loaded && (
        <p className="browser__loading" role="status">
          Loading {page.site}…
        </p>
      )}
      <iframe
        data-loaded={loaded}
        src={page.src}
        title={page.title}
        sandbox={SANDBOX}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; gamepad; picture-in-picture"
        onLoad={() => {
          setLoaded(true)
          onLoad(visit.id)
        }}
      />
      <p className="browser__hint">
        <span>Blank page? Some sites refuse to open in here.</span>
        <a href={visit.address} target="_blank" rel="noreferrer">
          Open in a real tab
          <LuExternalLink aria-hidden />
        </a>
      </p>
    </div>
  )
}
