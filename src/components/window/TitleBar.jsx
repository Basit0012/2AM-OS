import { IoIosClose, IoIosRemove } from 'react-icons/io'
import { LuMaximize2, LuMinimize2 } from 'react-icons/lu'

export default function TitleBar({ label, title, zoomed, canZoom, onClose, onMinimize, onZoom }) {
  return (
    <header className="title-bar" onDoubleClick={canZoom ? onZoom : undefined}>
      <div className="title-bar__dots" onDoubleClick={(event) => event.stopPropagation()}>
        <button type="button" className="dot dot--close" aria-label={`Close ${label}`} onClick={onClose}>
          <IoIosClose aria-hidden />
        </button>
        <button type="button" className="dot dot--minimize" aria-label={`Minimise ${label}`} onClick={onMinimize}>
          <IoIosRemove aria-hidden />
        </button>
        <button
          type="button"
          className="dot dot--zoom"
          aria-label={zoomed ? `Restore ${label}` : `Zoom ${label}`}
          disabled={!canZoom}
          onClick={onZoom}
        >
          {zoomed ? <LuMinimize2 aria-hidden /> : <LuMaximize2 aria-hidden />}
        </button>
      </div>
      <p className="title-bar__title">{title}</p>
    </header>
  )
}
