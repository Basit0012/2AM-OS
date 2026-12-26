import { apps, getApp } from '../../config/apps'
import { profile } from '../../config/profile'
import { useWindows } from '../../context/windowsContext'
import { useViewport } from '../../hooks/useViewport'

const visit = (url) => window.open(url, '_blank', 'noopener')
const divider = { divider: true }
const toggleFullScreen = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()

/** The menu bar's contents. An item without an `action` is disabled. */
export function useMenus({ onRestart }) {
  const { windows, activeId, open, minimize, toggleZoom, close, closeAll } = useWindows()
  const { isMobile } = useViewport()

  const forActive = (action) => (activeId ? () => action(activeId) : undefined)
  const activeLabel = activeId ? ` ${getApp(activeId).label}` : ' Window'
  const restart = () => {
    closeAll()
    onRestart()
  }

  return {
    apple: [
      { label: `About ${profile.name}`, action: () => open('profile') },
      divider,
      { label: 'Restart…', action: restart },
    ],
    app: activeId
      ? [
          { label: `Hide${activeLabel}`, action: forActive(minimize) },
          divider,
          { label: `Quit${activeLabel}`, action: forActive(close) },
        ]
      : [
          { label: 'Open Projects', action: () => open('projects') },
          { label: 'Open Resume', action: () => open('resume') },
        ],
    file: [
      ...apps.map((app) => ({ label: `Open ${app.label}`, action: () => open(app.id) })),
      divider,
      { label: `Close${activeLabel}`, action: forActive(close) },
      { label: 'Close All', action: windows.length ? closeAll : undefined },
    ],
    view: [
      {
        label: document.fullscreenElement ? 'Exit Full Screen' : 'Enter Full Screen',
        action: document.fullscreenEnabled ? toggleFullScreen : undefined,
      },
    ],
    go: [
      { label: 'Portfolio Website', action: () => visit(profile.links.website) },
      { label: 'GitHub', action: () => visit(profile.links.github) },
      { label: 'X', action: () => visit(profile.links.x) },
      { label: 'YouTube', action: () => visit(profile.links.youtube) },
    ],
    window: [
      { label: 'Minimise', action: forActive(minimize) },
      { label: 'Zoom', action: isMobile ? undefined : forActive(toggleZoom) },
      divider,
      ...(windows.length
        ? apps
            .filter((app) => windows.some((win) => win.id === app.id))
            .map((app) => ({ label: app.label, checked: app.id === activeId, action: () => open(app.id) }))
        : [{ label: 'No open windows' }]),
    ],
    help: [{ label: 'Terminal Commands', action: () => open('terminal') }],
  }
}
