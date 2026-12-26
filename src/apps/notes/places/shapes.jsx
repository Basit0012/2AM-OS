/** Things that are in more than one scene, or many times in the same one. */
export const Pines = ({ at, fill }) => (
  <g fill={fill}>
    {at.map(([x, y, size]) => (
      <path key={x} d="M0-22L5-12H2.500L7-4H1.200V0h-2.400V-4H-7L-2.5-12H-5Z" transform={`translate(${x} ${y}) scale(${size})`} />
    ))}
  </g>
)

export const Stars = () => (
  <g fill="#fff">
    {[[14, 12], [31, 26], [47, 9], [62, 21], [84, 8], [101, 24], [119, 13], [133, 30], [150, 9], [168, 22], [22, 40], [74, 36]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r=".6" />
    ))}
  </g>
)

export const Dome = ({ x, y, size = 1, fill }) => (
  <path d="M0-15v3q8 3 7 10l1 2H-8l1-2q-1-7 7-10v-3Z" transform={`translate(${x} ${y}) scale(${size})`} fill={fill} />
)
