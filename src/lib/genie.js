// The genie effect. A window is a rectangle, and its dock icon is a much smaller one.
// At every moment we work out where the window's four corners should be, then build the
// matrix3d that maps the window onto that four-sided shape.

const clamp = (value) => Math.min(1, Math.max(0, value))
const lerp = (from, to, t) => from + (to - from) * t
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const easeInOutSoft = (t) => (t < 0.5 ? 2 * t ** 2 : 1 - (-2 * t + 2) ** 2 / 2)

/** CSS matrix mapping a width x height box at the origin onto corners [tl, tr, br, bl]. */
export function quadMatrix(width, height, [tl, tr, br, bl]) {
  const dx1 = tr.x - br.x
  const dx2 = bl.x - br.x
  const dx3 = tl.x - tr.x + br.x - bl.x
  const dy1 = tr.y - br.y
  const dy2 = bl.y - br.y
  const dy3 = tl.y - tr.y + br.y - bl.y
  const det = dx1 * dy2 - dx2 * dy1

  const g = (dx3 * dy2 - dx2 * dy3) / det
  const h = (dx1 * dy3 - dx3 * dy1) / det
  const a = tr.x - tl.x + g * tr.x
  const b = bl.x - tl.x + h * bl.x
  const d = tr.y - tl.y + g * tr.y
  const e = bl.y - tl.y + h * bl.y

  const m = [
    a / width, d / width, 0, g / width,
    b / height, e / height, 0, h / height,
    0, 0, 1, 0,
    tl.x, tl.y, 0, 1,
  ]
  return `matrix3d(${m.map((n) => n.toFixed(8)).join(',')})`
}

/**
 * Corners of the window at `progress`, relative to the window's own top-left.
 * 0 is the resting window, 1 is fully inside the dock icon.
 */
export function genieCorners(win, icon, progress) {
  // The bottom edge leaves first and the top follows, which makes the funnel.
  const bottom = easeInOut(clamp(progress / 0.62))
  const top = easeInOutSoft(clamp((progress - 0.24) / 0.76))

  const left = icon.left - win.left
  const right = left + icon.width
  const iconTop = icon.top - win.top
  const iconBottom = iconTop + icon.height

  const topY = lerp(0, iconTop, top)
  const bottomY = lerp(win.height, iconBottom, bottom)

  return [
    { x: lerp(0, left, top), y: topY },
    { x: lerp(win.width, right, top), y: topY },
    { x: lerp(win.width, right, bottom), y: bottomY },
    { x: lerp(0, left, bottom), y: bottomY },
  ]
}

export const genieTransform = (win, icon, progress) =>
  progress <= 0 ? 'none' : quadMatrix(win.width, win.height, genieCorners(win, icon, progress))
