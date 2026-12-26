/** Things that are on more than one poster, or more than once on the same one. */
export const Palm = ({ x, y, tilt, height = 58 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M-1.6 0L-.7 ${-height}h1.4L1.6 0Z`} fill="#3b2412" />
    <g transform={`translate(0 ${-height})`} fill="#176b3a">
      {[-160, -125, -90, -55, -20].map((angle) => (
        <path key={angle} d="M0 0Q8-6 17 0 8-1 0 0Z" transform={`rotate(${angle})`} />
      ))}
    </g>
  </g>
)

export const Chair = ({ x, colour }) => (
  <g transform={`translate(${x} 0)`} fill={colour}>
    <path d="M0 76q0-26 12-26t12 26q0 5-5 5H5q-5 0-5-5Z" />
    <rect x="-1" y="83" width="26" height="6" rx="3" />
    <path d="M3 89h3l-2 24H1ZM18 89h3l2 24h-3Z" />
  </g>
)

export const Mic = ({ x = 50, y = 40, tilt = 0, fill = '#1b1b1f', mesh = '#c9c9cf' }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-6 12h12L3.5 52h-7Z" fill={fill} />
    <circle r="12" fill={mesh} />
    <path d="M-12 0h24M-10.4-6h20.8M-10.4 6h20.8M0-12v24M-6-10.4v20.8M6-10.4v20.8" stroke={fill} strokeOpacity=".45" strokeWidth=".9" />
    <rect x="-11" y="8.6" width="22" height="4.4" rx="2" fill={fill} />
  </g>
)
