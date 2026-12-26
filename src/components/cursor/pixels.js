// The cursors as pixel art: X is the outline and a dot is the fill.
const ARROW = `
X
XX
X.X
X..X
X...X
X....X
X.....X
X......X
X.......X
X........X
X.....XXXXX
X..X..X
X.X X..X
XX  X..X
X    X..X
     X..X
      XX`

const FIST = `
XXX..X..X..X..X
X.X..X..X..X..X
X..X..........X
 X............X
 X...........X
  X..........X
  X.........X
   X........X
   XXXXXXXXXX`

const FINGER = `
      XX
     X..X
     X..X
     X..X
     X..X
     X..X
   XXX..XXX
  X..X..X..XX
  X..X..X..X.X${FIST}`

const POINT = `
   XX
  X..X
  X..X
  X..X
  X..X
  X..X
  X..XXXXXX
  X..X..X..XX
  X..X..X..X.X${FIST}`

/** One path of unit squares for every cell that holds the given character. */
const squares = (rows, wanted) =>
  rows.map((row, y) => [...row].map((cell, x) => (wanted.includes(cell) ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')

function sprite(art, tip) {
  const rows = art.slice(1).split('\n')
  return { width: Math.max(...rows.map(({ length }) => length)), height: rows.length, tip, line: squares(rows, 'X'), fill: squares(rows, '.') }
}

/** `tip` is the cell that does the clicking. */
export const sprites = {
  arrow: sprite(ARROW, [0, 0]),
  finger: sprite(FINGER, [7, 0]),
  point: sprite(POINT, [4, 0]),
}
