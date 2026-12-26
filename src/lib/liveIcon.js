// Draws the tab icon in once, as the site opens: a crescent moon fills up and becomes a clock, whose hands
// run from midnight to two. Then the dot pops in.
// Browsers show an animated SVG as a still picture, so each frame is drawn on a small canvas and handed
// to the tab. The shapes are the ones in public/favicon.svg, which takes over again at the end.
const SIZE = 64
const FRAME = 60
const MOON = 360 // the crescent, held still
const FILL = 540
const RUN = 1140
const POP = 420
const LENGTH = MOON + FILL + RUN + POP

const DARK = '#17171a'
const TURN = Math.PI * 2

const tile = new Path2D('M22 0H42C57.5 0 64 6.5 64 22V42C64 57.5 57.5 64 42 64H22C6.5 64 0 57.5 0 42V22C0 6.5 6.5 0 22 0Z')

const clamp = (value) => Math.min(1, Math.max(0, value))
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const easeOutBack = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2

const disc = (ctx, x, y, radius, colour) => {
  ctx.fillStyle = colour
  ctx.beginPath()
  ctx.arc(x, y, Math.max(0, radius), 0, TURN)
  ctx.fill()
}

const hand = (ctx, angle, length) => {
  ctx.beginPath()
  ctx.moveTo(32, 32)
  ctx.lineTo(32 + Math.sin(angle) * length, 32 - Math.cos(angle) * length)
  ctx.stroke()
}

const draw = (ctx, elapsed) => {
  const fill = easeInOut(clamp((elapsed - MOON) / FILL))
  const run = easeInOut(clamp((elapsed - MOON - FILL) / RUN))
  const pop = easeOutBack(clamp((elapsed - MOON - FILL - RUN) / POP))
  const shadow = 13 + fill * 40

  ctx.clearRect(0, 0, SIZE, SIZE)
  ctx.save()
  ctx.clip(tile)
  ctx.fillStyle = DARK
  ctx.fillRect(0, 0, SIZE, SIZE)
  disc(ctx, 32, 32, 24, '#fff')
  if (fill < 1) disc(ctx, 32 + shadow, 32 - shadow * 0.55, 22, DARK)
  ctx.restore()

  if (run > 0) {
    ctx.strokeStyle = DARK
    ctx.lineWidth = 6
    ctx.lineCap = 'round'
    hand(ctx, run * 2 * TURN, 17) // two hours are two full turns for this hand
    hand(ctx, (run * TURN) / 6, 13)
  }
  if (pop > 0) disc(ctx, 32, 32, 5 * pop, '#0a84ff')
}

export function startLiveIcon() {
  const link = document.querySelector('link[rel="icon"]')
  const ctx = document.createElement('canvas').getContext('2d')
  if (!link || !ctx || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx.canvas.width = SIZE
  ctx.canvas.height = SIZE

  const still = { href: link.href, type: link.type }
  let elapsed = 0 // counted in frames, so a busy start slows the drawing instead of skipping it
  const timer = setInterval(() => {
    elapsed += FRAME
    if (elapsed > LENGTH) {
      clearInterval(timer)
      Object.assign(link, still)
      return
    }
    draw(ctx, elapsed)
    link.type = 'image/png'
    link.href = ctx.canvas.toDataURL('image/png')
  }, FRAME)
}
