// Where windows sit. Coordinates are relative to the area under the menu bar.

export const MENUBAR_HEIGHT = 32
const TITLEBAR_HEIGHT = 38
const DOCK_SPACE = 94
const MOBILE_DOCK_SPACE = 70
const MARGIN = 10
const CASCADE = 34
const INTRO_WIDTH = 400 // on wide screens, windows first open clear of the name on the desktop
const REACHABLE = 120 // px of a title bar that must stay on screen

export function initialFrame(size, slot, viewport) {
  const areaHeight = viewport.height - MENUBAR_HEIGHT - DOCK_SPACE
  const width = Math.min(size.width, viewport.width - MARGIN * 2)
  const left = viewport.width >= 1280 ? INTRO_WIDTH : 0
  const height = Math.min(size.height, areaHeight - MARGIN * 2)
  // Start just up and left of centre, then step down and right for each slot.
  const offset = ((slot % 5) - 1) * CASCADE
  const fit = (value, max) => Math.round(Math.min(Math.max(MARGIN, value), Math.max(MARGIN, max)))
  return {
    width,
    height,
    x: fit(left + (viewport.width - left - width) / 2 + offset, viewport.width - width - MARGIN),
    y: fit((areaHeight - height) / 2 + offset, areaHeight - height - MARGIN),
  }
}

export function zoomedFrame({ width, height, isMobile }) {
  const margin = isMobile ? 0 : MARGIN
  const dock = isMobile ? MOBILE_DOCK_SPACE : DOCK_SPACE
  return {
    x: margin,
    y: margin,
    width: width - margin * 2,
    height: height - MENUBAR_HEIGHT - dock - margin,
  }
}

/** Nudges a frame so its title bar can always be grabbed again. */
export function keepReachable(frame, viewport) {
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
  return {
    ...frame,
    x: clamp(frame.x, REACHABLE - frame.width, viewport.width - REACHABLE),
    y: clamp(frame.y, 0, viewport.height - MENUBAR_HEIGHT - DOCK_SPACE + TITLEBAR_HEIGHT),
  }
}
