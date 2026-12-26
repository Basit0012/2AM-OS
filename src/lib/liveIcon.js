// The icon in the browser tab, moving. Browsers show an animated SVG as a still picture, so each frame
// is drawn on a small canvas and handed to the tab. The shapes are the ones in public/favicon.svg.
const SIZE = 64
const FRAME = 90 // milliseconds, about as often as a tab can redraw its icon
const RISE = 1800
const LOOP = 6000
const SHOOTING_STAR = { from: 2600, length: 900 }
const STARS = [
  { x: 11, y: 13, size: 3.4, at: 600 },
  { x: 53, y: 11, size: 4.2, at: 1500 },
  { x: 55, y: 30, size: 3, at: 4300 },
]
const TWINKLE = 1100

const tile = new Path2D('M22 0H42C57.5 0 64 6.5 64 22V42C64 57.5 57.5 64 42 64H22C6.5 64 0 57.5 0 42V22C0 6.5 6.5 0 22 0Z')
const moon = new Path2D('M44.3 15.3A17 17 0 1 0 44.3 38.7A12.5 12.5 0 1 1 44.3 15.3Z')
const ridge = new Path2D('M-2 57L8 50.5L15 53L25 46L31 49L46 41.5L53 48L57 47L66 54V66H-2Z')

const clamp = (value) => Math.min(1, Math.max(0, value))
const easeOutBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2

const gradient = (ctx, stops, x = 0) => {
  const fill = ctx.createLinearGradient(0, 0, x, SIZE)
  stops.forEach(([at, colour]) => fill.addColorStop(at, colour))
  return fill
}

const drawStar = (ctx, { x, y, size }, glow) => {
  const r = size * (0.45 + glow * 0.75)
  ctx.globalAlpha = 0.45 + glow * 0.55
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.quadraticCurveTo(x, y, x, y + r)
  ctx.quadraticCurveTo(x, y, x - r, y)
  ctx.quadraticCurveTo(x, y, x, y - r)
  ctx.fill()
  ctx.globalAlpha = 1
}

const drawShootingStar = (ctx, t) => {
  const x = 68 - t * 74
  const y = 2 + t * 34
  const trail = ctx.createLinearGradient(x, y, x + 20, y - 9.2)
  trail.addColorStop(0, '#fff')
  trail.addColorStop(1, 'rgb(255 255 255 / 0%)')
  ctx.strokeStyle = trail
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + 20, y - 9.2)
  ctx.stroke()
}

const draw = (ctx, elapsed) => {
  const rise = easeOutBack(clamp(elapsed / RISE))
  const now = elapsed > RISE ? (elapsed - RISE) % LOOP : -1

  ctx.clearRect(0, 0, SIZE, SIZE)
  ctx.save()
  ctx.clip(tile)
  ctx.fillStyle = gradient(ctx, [[0, '#1d1f5c'], [0.42, '#6a4bb0'], [0.68, '#ef7f9d'], [0.86, '#ffc48a']])
  ctx.fillRect(0, 0, SIZE, SIZE)

  ctx.fillStyle = '#fff'
  STARS.forEach((star) => {
    const t = clamp((now - star.at) / TWINKLE)
    ctx.save()
    ctx.globalAlpha = clamp(rise)
    drawStar(ctx, star, Math.sin(t * Math.PI))
    ctx.restore()
  })
  const crossing = (now - SHOOTING_STAR.from) / SHOOTING_STAR.length
  if (crossing > 0 && crossing < 1) drawShootingStar(ctx, crossing)

  ctx.save()
  ctx.translate(0, (1 - rise) * 46)
  ctx.fillStyle = gradient(ctx, [[0, '#fff'], [0.7, '#ffe6c4']])
  ctx.fill(moon)
  ctx.restore()

  ctx.fillStyle = gradient(ctx, [[0.5, '#4b2a6b'], [1, '#17123a']], SIZE)
  ctx.fill(ridge)
  ctx.restore()
}

/** Starts the moving tab icon. It holds still in a background tab, and for people who ask for less motion. */
export function startLiveIcon() {
  const link = document.querySelector('link[rel="icon"]')
  const ctx = document.createElement('canvas').getContext('2d')
  if (!link || !ctx) return
  ctx.canvas.width = SIZE
  ctx.canvas.height = SIZE

  const still = { href: link.href, type: link.type }
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
  let elapsed = 0
  let timer

  const tick = () => {
    draw(ctx, elapsed)
    elapsed += FRAME
    const frame = ctx.canvas.toDataURL('image/png')
    if (link.href === frame) return // nothing moved, so leave the tab alone
    link.type = 'image/png'
    link.href = frame
  }

  const update = () => {
    clearInterval(timer)
    if (calm.matches || document.hidden) Object.assign(link, still)
    else timer = setInterval(tick, FRAME)
  }

  document.addEventListener('visibilitychange', update)
  calm.addEventListener('change', update)
  update()
}
