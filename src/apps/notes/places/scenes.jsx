import { Dome, Pines, Stars } from './shapes'

/** One drawing for each place, in three layers from far to near, so they can move apart. Each sheet is 180 by 100. */
export const scenes = {
  tripura: {
    sky: 'linear-gradient(#5b2a6e, #e2617a 55%, #ffb27a 75%)',
    layers: [
      <>
        <circle cx="128" cy="50" r="13" fill="#ffe2a8" />
        <path d="M0 62q30-10 60-3t60-4 60 3v12H0Z" fill="#7b3f78" />
      </>,
      <>
        <rect y="68" width="180" height="32" fill="#c65a7c" />
        <g fill="#fff4ea">
          <path d="M42 70V56h96v14Z" />
          <path d="M46 56V46h12v10ZM84 56V42h14v14ZM122 56V46h12v10ZM66 56v-6h8v6ZM106 56v-6h8v6Z" />
        </g>
        <Dome x={52} y={46} size={0.85} fill="#d64b52" />
        <Dome x={91} y={42} size={1.1} fill="#d64b52" />
        <Dome x={128} y={46} size={0.85} fill="#d64b52" />
        <path d="M48 70v-6a3 3 0 0 1 6 0v6ZM60 70v-6a3 3 0 0 1 6 0v6ZM72 70v-6a3 3 0 0 1 6 0v6ZM87 70v-7a4 4 0 0 1 8 0v7ZM104 70v-6a3 3 0 0 1 6 0v6ZM116 70v-6a3 3 0 0 1 6 0v6ZM127 70v-6a3 3 0 0 1 6 0v6Z" fill="#8c3a5e" />
        <path d="M44 74h92M52 78h76M62 82h56M74 86h34" stroke="#fff4ea" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" />
      </>,
      <>
        <path d="M0 92q40-7 90-2t90-3v13H0Z" fill="#3a1748" />
        <path d="M8 96q3-22-2-34M14 96q0-18 6-28M20 98q-2-14-10-22M160 96q-2-22 4-36M168 96q2-16-4-26M174 98q-2-18 4-30" fill="none" stroke="#3a1748" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M112 90h26l-4 5h-18ZM126 90V80l-3 0" fill="#3a1748" stroke="#3a1748" />
      </>,
    ],
  },
  secunderabad: {
    sky: 'linear-gradient(#f9d976, #f39f86 80%)',
    layers: [
      <path d="M0 78V62h12v-7h10v7h16V50h12v12h18v-6h14v6h14V48h12v14h16v-8h12v8h16V52h10v10h18v18Z" fill="#dc7f6c" key="far" />,
      <>
        <g transform="translate(46 2)">
          <path d="M80 82V34h20v48Z" fill="#fff1d6" />
          <path d="M77 34h26l-3-5H80ZM76 82h28v-6H76Z" fill="#c9563f" />
          <path d="M83 29V19h14v10ZM81 19h18L90 7Z" fill="#c9563f" />
          <circle cx="90" cy="43" r="6.5" fill="#fff" stroke="#6b2b2b" strokeWidth="1.3" />
          <path d="M90 43v-4.500M90 43l3 1.6" stroke="#6b2b2b" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M86 76V62a4 4 0 0 1 8 0v14Z" fill="#6b2b2b" />
        </g>
        <rect y="82" width="180" height="18" fill="#8f3f3a" />
        <g fill="#2c5b8a">
          <path d="M108 66h72v14h-72Z" />
          <path d="M108 72h72v2.500h-72Z" fill="#fff1d6" />
        </g>
        <path d="M112 68h7v3.500h-7ZM123 68h7v3.500h-7ZM134 68h7v3.500h-7ZM145 68h7v3.500h-7ZM156 68h7v3.500h-7ZM167 68h7v3.500h-7Z" fill="#ffe9a8" />
        <path d="M106 82h74" stroke="#401c22" strokeWidth="2" strokeDasharray="5 3" />
      </>,
      <>
        <path d="M22 100q4-22-2-40l4 0q3 10 8 14l-2 4q6 8 4 22Z" fill="#401c22" />
        <path d="M-6 58q2-16 20-16 8-10 22-4 16-2 18 12 6 10-8 13-12 6-24 1-14 6-22 1-8-1-6-7Z" fill="#d8322c" />
        <path d="M4 52q8-7 16-3M28 46q8-4 14 1M20 60q8 2 14-2" fill="none" stroke="#ff7a4d" strokeWidth="2" strokeLinecap="round" />
        <path d="M0 96h180v4H0Z" fill="#401c22" />
      </>,
    ],
  },
  delhi: {
    sky: 'linear-gradient(#0a0f2c, #26306b 60%, #8a5a7c)',
    layers: [
      <>
        <Stars />
        <circle cx="142" cy="24" r="9" fill="#fff3cf" />
        <path d="M0 76q20-9 34-3 16-8 32-1h48q18-8 34 0 16-6 32 2v8H0Z" fill="#1b2150" />
      </>,
      <>
        <circle cx="90" cy="60" r="38" fill="#ffb347" fillOpacity=".2" />
        <path d="M64 82V34h52v48h-15V56a11 11 0 0 0-22 0v26Z" fill="#e8b878" />
        <path d="M61 34h58v-4H61ZM67 30h46v-5H67ZM76 25h28v-4H76ZM61 82h20v-3H61ZM99 82h20v-3H99Z" fill="#f6d3a0" />
        <path d="M64 42h52" stroke="#b07a48" strokeWidth="1.2" />
        <path d="M68 66h7v-9h-7ZM105 66h7v-9h-7Z" fill="#b07a48" />
        <rect y="82" width="180" height="18" fill="#141a3f" />
        <path d="M80 82h20l22 18H58Z" fill="#3a3f6e" />
      </>,
      <>
        <g stroke="#070a1f" strokeWidth="1.6">
          <path d="M22 100V56q0-5 7-5M158 100V56q0-5-7-5" fill="none" />
        </g>
        <g fill="#ffd98a">
          <circle cx="30" cy="52" r="2.6" />
          <circle cx="150" cy="52" r="2.6" />
          <circle cx="30" cy="52" r="8" fillOpacity=".25" />
          <circle cx="150" cy="52" r="8" fillOpacity=".25" />
        </g>
        <path d="M112 96v-8q0-8 9-8h11q8 0 9 9v7Z" fill="#1f8a4c" />
        <path d="M112 88q0-9 9-9h11q8 0 9 9Z" fill="#ffcb1f" />
        <path d="M117 88v-3q0-3 4-3h5v6Z" fill="#070a1f" />
        <circle cx="118" cy="96" r="3" fill="#070a1f" />
        <circle cx="136" cy="96" r="3" fill="#070a1f" />
      </>,
    ],
  },
  naushera: {
    sky: 'linear-gradient(#78b7d8, #ffe6b8 75%)',
    layers: [
      <>
        <circle cx="134" cy="26" r="10" fill="#fff6d8" />
        <path d="M0 66L26 44 48 58 80 34 108 56 132 40 180 66V80H0Z" fill="#8fb3bf" />
      </>,
      <>
        <path d="M0 62q30-14 58 6l22 32H0ZM180 56q-34-10-58 12l-16 32h74Z" fill="#4f8a5b" />
        <path d="M84 72q22-4 8 6t2 22h-44q22-14 30-20t4-8Z" fill="#cfeaf2" />
        <path d="M84 80q6-1 8 0M74 88q8-2 14 0M66 95q10-2 18 0" stroke="#7fb9cb" strokeWidth="1" fill="none" />
        <g>
          <path d="M136 72h12v8h-12ZM152 68h12v9h-12Z" fill="#fff1d6" />
          <path d="M134 72l8-6 8 6ZM150 68l8-6 8 6Z" fill="#c9563f" />
        </g>
      </>,
      <>
        <path d="M0 90q34-10 62 10H0ZM180 84q-40-4-62 16h62Z" fill="#1f4a35" />
        <Pines at={[[10, 94, 1.5], [26, 96, 1.1], [150, 94, 1.3], [168, 92, 1.7]]} fill="#163626" />
      </>,
    ],
  },
  poonch: {
    sky: 'linear-gradient(#e8836b, #ffd3a1 70%)',
    layers: [
      <>
        <path d="M0 62L22 36 38 50 66 18 92 48 112 28 140 54 158 38 180 56V82H0Z" fill="#7a86a8" />
        <path d="M66 18L78 32 71 30 65 38 59 30 53 33ZM112 28L122 38 115 37 110 43 103 38ZM22 36L30 43 22 43 15 45ZM158 38L166 45 158 45 151 45Z" fill="#fff" />
      </>,
      <>
        <path d="M0 80q36-8 58-18h64q26 10 58 14v24H0Z" fill="#b5652f" />
        <g fill="#f3d9b0">
          <path d="M60 64V46h60v18Z" />
          <path d="M56 64V38h11v26ZM113 64V38h11v26ZM84 64V40h12v24Z" />
          <path d="M56 38v-3h2.500v2h3v-2h2.500v2h3V38ZM113 38v-3h2.500v2h3v-2h2.500v2h3V38ZM69 46v-3h3v3ZM75 46v-3h3v3ZM99 46v-3h3v3ZM105 46v-3h3v3Z" />
        </g>
        <Dome x={90} y={40} size={0.8} fill="#a8452f" />
        <path d="M86 64v-8a4 4 0 0 1 8 0v8ZM60 46h3v6h-3ZM117 46h3v6h-3ZM72 54h3v5h-3ZM104 54h3v5h-3Z" fill="#7a3a24" />
      </>,
      <>
        <path d="M0 88q50-10 90 2t90-6v16H0Z" fill="#5a2418" />
        <g>
          <path d="M20 96V74M160 94V70" stroke="#3a160f" strokeWidth="3" />
          <path d="M20 50q14 6 11 20-3 11-11 11T9 70Q6 56 20 50ZM160 44q15 7 12 22-3 12-12 12t-12-12q-3-15 12-22Z" fill="#e0532a" />
          <path d="M20 60v16M160 54v18" stroke="#ff9a4d" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </>,
    ],
  },
  rajouri: {
    sky: 'linear-gradient(#4aa6d6, #d9f3e6 78%)',
    layers: [
      <>
        <path d="M66 40q3-8 11-5 5-7 12 0 9-1 8 6H64ZM116 18q3-7 10-4 5-6 11 0 8 0 7 6h-30Z" fill="#fff" />
        <path d="M0 58Q28 34 54 52T108 44 180 50V80H0Z" fill="#6fbf9a" />
      </>,
      <>
        <path d="M0 74Q40 46 88 64T180 58v42H0Z" fill="#3c9a5f" />
        <path d="M8 76Q46 54 88 70t92-6M4 84q44-18 86-6t90-4M0 92q46-14 90-6t90-4" fill="none" stroke="#a5dd84" strokeWidth="2" />
        <path d="M108 62h13v9h-13ZM58 66h11v8H58Z" fill="#fff1d6" />
        <path d="M106 62l8.5-7 8.5 7ZM56 66l7.5-6 7.5 6Z" fill="#2f6fa8" />
      </>,
      <>
        <path d="M0 94q60-12 180-4v10H0Z" fill="#12462d" />
        <Pines at={[[14, 96, 1.8], [34, 97, 1.2], [140, 95, 1.2], [158, 94, 2]]} fill="#0d3422" />
        <g fill="#fff">
          <path d="M78 88q0-5 6-5t7 5q0 3-6.5 3T78 88ZM100 90q0-4 5-4t6 4q0 2.6-5.5 2.600T100 90Z" />
          <path d="M80 90v4M88 90v4M102 92v3M108 92v3" stroke="#1c2a22" strokeWidth="1" />
        </g>
        <circle cx="91.5" cy="85.5" r="2" fill="#1c2a22" />
        <circle cx="111.5" cy="88" r="1.7" fill="#1c2a22" />
      </>,
    ],
  },
  andaman: {
    sky: 'linear-gradient(#16a3c9, #a9f0e4 62%)',
    layers: [
      <>
        <circle cx="116" cy="24" r="10" fill="#fff7c9" />
        <path d="M96 60q10-16 30-14 24-4 34 14Z" fill="#2f8f6a" />
      </>,
      <>
        <rect y="58" width="180" height="42" fill="#0f93b5" />
        <path d="M0 74q45-8 90 0t90 0v26H0Z" fill="#25c2c0" />
        <path d="M14 64h20M56 67h16M110 64h26M150 69h16M26 80h22M96 79h20M134 84h18" stroke="#d6fff5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M62 70h30l-5 8H68Z" fill="#fff" />
        <path d="M76 70V46l16 20H76ZM74 70V50L62 66h12Z" fill="#ff7a4d" />
      </>,
      <>
        <path d="M0 94q40-12 86-3t94-3v12H0Z" fill="#ffe3a6" />
        <path d="M164 98q-2-30-18-50l4-2q18 20 21 52Z" fill="#6b3c1a" />
        <g fill="#0f6b4a">
          {[-190, -150, -110, -60, -20, 15].map((angle) => (
            <path key={angle} d="M0 0q14-10 32 2-16-3-32-2Z" transform={`translate(148 47) rotate(${angle})`} />
          ))}
        </g>
        <path d="M30 94l2.5-5 2.5 5 5 1-4 3 1 4h-9l1-4-4-3Z" fill="#ff7a4d" />
      </>,
    ],
  },
  himachal: {
    sky: 'linear-gradient(#2e6fc0, #cfe8ff 75%)',
    layers: [
      <>
        <path d="M0 64L18 40 32 50 56 16 74 40 90 26 112 50 132 20 154 46 166 36 180 50V84H0Z" fill="#6c8fbd" />
        <path d="M0 58L18 40 32 50 56 16 74 40 90 26 112 50 132 20 154 46 166 36 180 50V58L166 47 156 57 144 46 134 58 126 44 112 62 98 50 90 40 80 54 68 46 56 40 44 56 32 60 18 52 6 64Z" fill="#fff" />
      </>,
      <>
        <path d="M0 74q46-18 92-6t88-8v40H0Z" fill="#3f9a54" />
        <g fill="none" stroke="#1f6e3c" strokeWidth="4" strokeLinecap="round" strokeDasharray=".1 5">
          <path d="M4 80q46-14 90-4t86-6M0 87q48-12 92-4t88-5M0 94q48-10 92-3t88-4" />
        </g>
        <path d="M120 60h20v11h-20Z" fill="#fff1d6" />
        <path d="M117 60l13-9 13 9Z" fill="#c9563f" />
        <path d="M127 71v-6h6v6Z" fill="#7a3a24" />
      </>,
      <>
        <path d="M0 97q60-7 180-2v5H0Z" fill="#0e3b25" />
        <Pines at={[[12, 98, 2.1], [32, 99, 1.4], [152, 98, 1.5], [170, 97, 2.3]]} fill="#0a2d1c" />
      </>,
    ],
  },
}
