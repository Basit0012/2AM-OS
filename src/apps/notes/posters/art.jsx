import { Chair, Mic, Palm } from './shapes'

/**
 * Every poster: its ground colour, the colour and lines of its title, and its drawing on a 100 by 150 sheet.
 * They are original drawings. The films' own posters belong to their studios.
 */
const hill = (d, fill) => <path d={d} fill={fill} />

export const posters = {
  Lakshya: {
    ground: '#f4b43c',
    ink: '#f4b43c',
    title: ['LAKSHYA'],
    art: (
      <>
        <circle cx="28" cy="50" r="15" fill="#fff3cf" />
        {hill('M0 150V126L30 104 52 112 74 44 82 40 100 70V150Z', '#1c2a33')}
        {hill('M74 44L82 40 90 53 82 60 78 54 71 62Z', '#fff')}
        <path d="M81 41V22" stroke="#1c2a33" strokeWidth="1.4" />
        <path d="M81 22q6-3 12 0v9q-6-3-12 0Z" fill="#d8432b" />
        <path d="M80 42Q60 70 56 101" fill="none" stroke="#f4b43c" strokeWidth=".9" />
        <circle cx="61.5" cy="77" r="2.6" fill="#f4b43c" />
        <path d="M61 79l-5 8 3 9M60 86l5 6M61 80l6-5" fill="none" stroke="#f4b43c" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  Border: {
    ground: '#e9782c',
    ink: '#2a130b',
    title: ['BORDER'],
    top: true,
    art: (
      <>
        <circle cx="50" cy="84" r="33" fill="#c22a1c" />
        {hill('M0 108Q30 96 58 106T100 102V150H0Z', '#7a3214')}
        {hill('M0 124Q34 112 60 122T100 118V150H0Z', '#2a130b')}
        <path d="M26 104h42l6-7-5-6H28l-7 6ZM36 91l3-9h17l4 9ZM58 84l28-6v2.6l-27 6Z" fill="#2a130b" />
        <path d="M0 134h100M0 142h100" stroke="#e9782c" strokeWidth=".8" />
        <path d="M8 131l4 6m0-6l-4 6M34 131l4 6m0-6l-4 6M60 131l4 6m0-6l-4 6M86 131l4 6m0-6l-4 6M21 139l4 6m0-6l-4 6M47 139l4 6m0-6l-4 6M73 139l4 6m0-6l-4 6" stroke="#e9782c" strokeWidth=".9" />
      </>
    ),
  },
  'Uri: The Surgical Strike': {
    ground: '#06231f',
    ink: '#b8ffd9',
    title: ['URI'],
    largest: 40,
    art: (
      <>
        <circle cx="50" cy="52" r="42" fill="#0d4a3c" />
        <circle cx="50" cy="52" r="42" fill="none" stroke="#5fe3a6" strokeWidth=".8" />
        <path d="M50 4v14M50 86v14M2 52h14M84 52h14" stroke="#5fe3a6" strokeWidth=".8" />
        <path d="M18 28h54" stroke="#b8ffd9" strokeWidth="1.2" />
        <path d="M44 28v5M32 40q0-8 12-8h8q8 0 10 6l22-1 2-6 2 0v12l-26 2q-3 5-10 5h-12q-8 0-8-10Z" fill="#b8ffd9" />
        <path d="M40 49v36M52 49v24" stroke="#b8ffd9" strokeWidth=".7" />
        <path d="M38 71h4v9l2 7h-2.6L40 81l-1.4 6H36l2-7ZM50 59h4v9l2 7h-2.6L52 69l-1.4 6H48l2-7Z" fill="#b8ffd9" />
        <circle cx="40" cy="68.5" r="2" fill="#b8ffd9" />
        <circle cx="52" cy="56.5" r="2" fill="#b8ffd9" />
      </>
    ),
  },
  Shershaah: {
    ground: '#1d3557',
    ink: '#ffd9a0',
    title: ['SHERSHAAH'],
    art: (
      <>
        <g transform="translate(50 58)" fill="#f08a24">
          {Array.from({ length: 18 }, (_, index) => (
            <path key={index} d="M-5-24Q0-46 2-48 3-34 5-24Z" transform={`rotate(${index * 20})`} />
          ))}
          <circle r="27" fill="#ffc15a" />
        </g>
        {hill('M0 122L26 74 38 90 54 58 78 98 88 86 100 106V150H0Z', '#0e1c30')}
        {hill('M54 58L65 76 58 73 53 82 48 73 44 78Z', '#fff')}
        {hill('M26 74L33 83 27 82 22 88 20 85Z', '#fff')}
      </>
    ),
  },
  'Sam Bahadur': {
    ground: '#5b6236',
    ink: '#f3e6c4',
    title: ['SAM', 'BAHADUR'],
    largest: 24,
    art: (
      <>
        <path d="M16 46Q22 14 54 14t36 26q-4 8-20 6L30 52q-14 4-14-6Z" fill="#2b2f1a" />
        <path d="M22 45q26-10 58-3l2 6q-30-6-58 4Z" fill="#171a0d" />
        <path d="M35 27l5 3 5-3-1.5 6 4 4h-5.500L40 42l-2-5h-5.500l4-4Z" fill="#e8b93c" />
        <path d="M50 74q-5-7-13-5-9 2-16 9-5 4-11 2 5 9 17 8 14-1 23-9 9 8 23 9 12 1 17-8-6 2-11-2-7-7-16-9-8-2-13 5Z" fill="#f3e6c4" />
      </>
    ),
  },
  Karwaan: {
    ground: '#8fd3d1',
    ink: '#17383f',
    title: ['KARWAAN'],
    top: true,
    art: (
      <>
        <circle cx="76" cy="58" r="10" fill="#ffe08a" />
        {hill('M0 92Q24 66 48 86T100 80V150H0Z', '#3f9d6d')}
        {hill('M0 108Q40 98 100 106V150H0Z', '#24704c')}
        {hill('M0 122h100v28H0Z', '#2d3338')}
        <path d="M4 137h14M28 137h14M52 137h14M76 137h14" stroke="#ffe08a" strokeWidth="2" />
        <path d="M16 122V96q0-14 14-14h42q9 0 12 12l3 12v16Z" fill="#1f6fb2" />
        <path d="M16 104h71l.8 6H16Z" fill="#fff" />
        <path d="M22 88h12v12H22ZM38 88h12v12H38ZM54 88h12v12H54ZM70 88h5q4 0 6 7l1.5 5H70Z" fill="#d9f4ff" />
        <path d="M24 80h34v-4H24Z" fill="#b5603a" />
        <g fill="#16191c">
          <circle cx="32" cy="123" r="7.5" />
          <circle cx="72" cy="123" r="7.5" />
        </g>
        <g fill="#c9ced2">
          <circle cx="32" cy="123" r="3" />
          <circle cx="72" cy="123" r="3" />
        </g>
      </>
    ),
  },
  'The Lunchbox': {
    ground: '#d9552c',
    ink: '#ffe9c7',
    title: ['THE', 'LUNCHBOX'],
    largest: 23,
    art: (
      <>
        <path d="M43 20q-5-5 0-10M57 20q5-5 0-10" fill="none" stroke="#ffe9c7" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M27 92V34q0-7 7-7h32q7 0 7 7v58" fill="none" stroke="#8e9aa3" strokeWidth="3" />
        <path d="M40 27q10-7 20 0" fill="none" stroke="#8e9aa3" strokeWidth="4" />
        {[34, 53, 72].map((top) => (
          <g key={top}>
            <rect x="31" y={top} width="38" height="18" rx="3" fill="#dfe6ea" />
            <rect x="31" y={top} width="38" height="4.5" rx="2" fill="#a9b5bd" />
            <rect x="36" y={top + 6} width="4" height="10" rx="2" fill="#fff" />
          </g>
        ))}
        <path d="M52 94h20v-13l-20-2Z" fill="#ffe9c7" transform="rotate(6 62 87)" />
        <path d="M56 84l11 2M55.5 88l11 2" stroke="#d9552c" strokeWidth=".9" />
      </>
    ),
  },
  'Kho Gaye Hum Kahan': {
    ground: '#2a1250',
    ink: '#ffd4ee',
    title: ['KHO GAYE', 'HUM KAHAN'],
    largest: 20,
    art: (
      <>
        <circle cx="50" cy="54" r="40" fill="#5c1f86" />
        <rect x="29" y="14" width="42" height="80" rx="7" fill="#120726" />
        <rect x="32" y="18" width="36" height="72" rx="4" fill="#ff6aa8" />
        <path d="M32 58l12-14 10 10 14-20v52q0 4-4 4H36q-4 0-4-4Z" fill="#ffb067" />
        <path d="M50 72q-11-14-11-22a11 11 0 0 1 22 0q0 8-11 22Z" fill="#fff" />
        <text x="50" y="55" fontSize="13" textAnchor="middle" fill="#2a1250">?</text>
        <path d="M17 40q-6-7-1-10 3-1 4 2 2-3 5-1 4 4-8 9ZM84 72q-6-7-1-10 3-1 4 2 2-3 5-1 4 4-8 9ZM80 26q-4-5-1-7 2-1 3 1 2-2 4 0 2 3-6 6Z" fill="#ff8fc0" />
      </>
    ),
  },
  Dhamaal: {
    ground: '#ffd23d',
    ink: '#d12a4f',
    title: ['DHAMAAL'],
    top: true,
    art: (
      <>
        {hill('M0 108Q50 96 100 108V150H0Z', '#25b3c4')}
        {hill('M6 124Q50 98 94 124L100 150H0Z', '#f39a4a')}
        <Palm x={34} y={116} tilt={-20} />
        <Palm x={36} y={116} tilt={14} height={52} />
        <Palm x={64} y={116} tilt={-14} height={52} />
        <Palm x={66} y={116} tilt={20} />
        <path d="M43 128h14v9H43Z" fill="#6b3c1a" />
        <path d="M42 128q8-8 16 0Z" fill="#8f5426" />
        <circle cx="50" cy="130.5" r="1.6" fill="#ffd23d" />
      </>
    ),
  },
  Golmaal: {
    ground: '#e23b3b',
    ink: '#fff6d8',
    title: ['GOLMAAL'],
    art: (
      <g fill="none" transform="translate(50 60)">
        <circle r="44" fill="#ffcf33" />
        <path d="M0 0a5 5 0 0 1 10 0 10 10 0 0 1-20 0 15 15 0 0 1 30 0 20 20 0 0 1-40 0 25 25 0 0 1 50 0 30 30 0 0 1-60 0 35 35 0 0 1 70 0" stroke="#e23b3b" strokeWidth="4.6" strokeLinecap="round" />
      </g>
    ),
  },
  '3 Idiots': {
    ground: '#f6efe0',
    ink: '#1f2b4d',
    title: ['3 IDIOTS'],
    top: true,
    art: (
      <>
        {hill('M0 108h100v42H0Z', '#7ec3e6')}
        <Chair x={8} colour="#e2543a" />
        <Chair x={38} colour="#f1a91e" />
        <Chair x={68} colour="#2d8f6a" />
        <path d="M16 130h68" stroke="#fff" strokeWidth="2" strokeDasharray="7 5" />
      </>
    ),
  },
  'Singh Is Bling': {
    ground: '#ff3f8e',
    ink: '#ffe04a',
    title: ['SINGH IS', 'BLING'],
    largest: 26,
    art: (
      <>
        <g fill="#ff6fab">
          {Array.from({ length: 12 }, (_, index) => (
            <path key={index} d="M-5-90L5-90 0 0Z" transform={`translate(50 48) rotate(${index * 30})`} />
          ))}
        </g>
        <path d="M22 46Q18 12 50 10t28 36q-14-9-28-9T22 46Z" fill="#1b3fae" />
        <path d="M24 40Q34 20 62 13M25 45Q42 26 72 22M36 40Q54 28 77 33" fill="none" stroke="#4f7bf0" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M42 38l8-12 8 12-8 3Z" fill="#c22a1c" />
        <path d="M24 48h52v3q0 12-12 12-10 0-12-10h-4q-2 10-12 10-12 0-12-12Z" fill="#14121a" />
        <path d="M30 53l7-2M58 53l7-2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M36 70q7-6 14 0 7-6 14 0 6 3 10-3-3 11-13 9-7-1-11-4-4 3-11 4-10 2-13-9 4 6 10 3Z" fill="#14121a" />
        <path d="M28 74q22 24 44 0" fill="none" stroke="#ffe04a" strokeWidth="4" strokeDasharray=".1 5.2" strokeLinecap="round" />
      </>
    ),
  },
  'Taxi Driver': {
    ground: '#141021',
    ink: '#ffcb1f',
    title: ['TAXI', 'DRIVER'],
    top: true,
    largest: 25,
    art: (
      <>
        <path d="M6 58h12v50H6ZM22 66h9v42h-9ZM70 62h10v46H70ZM84 54h11v54H84Z" fill="#33224d" />
        <path d="M9 64h2v3H9ZM13 74h2v3h-2ZM73 70h2v3h-2ZM88 62h2v3h-2ZM90 78h2v3h-2ZM25 76h2v3h-2Z" fill="#ff5a5a" />
        {hill('M0 122h100v28H0Z', '#221a38')}
        <path d="M22 124V104l9-22q2-4 6-4h26q4 0 6 4l9 22v20Z" fill="#ffcb1f" />
        <path d="M34 100l5-15q1-2 3-2h16q2 0 3 2l5 15Z" fill="#141021" />
        <rect x="40" y="70" width="20" height="8" rx="2" fill="#fff3c0" />
        <path d="M22 109h56v5H22Z" fill="#141021" />
        <path d="M22 109h7v2.500h7v2.500h7v-2.500h7V109h7v2.500h7v2.500h7v-2.500h7V109" fill="#ffcb1f" />
        <path d="M25 117h9v4h-9ZM66 117h9v4h-9Z" fill="#ff4d3d" />
        <path d="M25 124h11v6H25ZM64 124h11v6H64Z" fill="#0b0814" />
        <path d="M24 132h12l-2 14h-8ZM64 132h12l-2 14h-8Z" fill="#ff4d3d" fillOpacity=".4" />
      </>
    ),
  },
  'American Psycho': {
    ground: '#b3131f',
    ink: '#fff',
    title: ['AMERICAN', 'PSYCHO'],
    largest: 22,
    art: (
      <>
        <g transform="rotate(-9 50 52)">
          <rect x="13" y="32" width="76" height="44" fill="#5e0810" fillOpacity=".55" />
          <rect x="11" y="28" width="76" height="44" fill="#f8f4e8" />
          <path d="M17 34h18M66 34h15M17 65h64" stroke="#9b958a" strokeWidth="1.2" />
          <path d="M32 48h34M38 54h22" stroke="#2b2826" strokeWidth="2" />
        </g>
        <path d="M71 52q9 13 9 19a9 9 0 0 1-18 0q0-6 9-19Z" fill="#d61b2a" />
        <path d="M66 72a5 5 0 0 0 4 4.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  'Fight Club': {
    ground: '#22302c',
    ink: '#ff8fb0',
    title: ['FIGHT', 'CLUB'],
    largest: 29,
    art: (
      <>
        <g transform="rotate(-8 50 44)">
          <rect x="14" y="26" width="72" height="42" rx="13" fill="#c9527a" />
          <rect x="14" y="21" width="72" height="42" rx="13" fill="#ff8fb0" />
          <rect x="20" y="26.5" width="60" height="31" rx="8" fill="none" stroke="#c9527a" strokeWidth="1.6" />
          <path d="M39 49V37q0-3 3-3t3 3v-1q0-3 3-3t3 3v1q0-3 3-3t3 3v2q0-2 2.5-2T62 42v6q0 6-7 6h-8q-8 0-8-5Z" fill="#c9527a" />
        </g>
        <g fill="none" stroke="#ffd3df" strokeWidth="1.2">
          <circle cx="82" cy="17" r="6" />
          <circle cx="92" cy="30" r="3" />
          <circle cx="14" cy="74" r="4.5" />
          <circle cx="24" cy="80" r="2.5" />
        </g>
      </>
    ),
  },
  'The Family Man': {
    ground: '#f0c26b',
    ink: '#1d2430',
    title: ['THE', 'FAMILY MAN'],
    top: true,
    largest: 19,
    art: (
      <>
        <path d="M8 150V88q0-14 18-20l14-6h20l14 6q18 6 18 20v62Z" fill="#fff" />
        <path d="M50 62h10l14 6q18 6 18 20v62H50Z" fill="#1d2430" />
        <path d="M40 62l10 13 10-13-3-4H43Z" fill="#dfe5ea" />
        <path d="M50 74l5 5-3 6 5 36-7 9-7-9 5-36-3-6Z" fill="#c8372d" />
        <path d="M66 66q6 34 2 52" fill="none" stroke="#8a5a2b" strokeWidth="4" />
        <path d="M60 116h15v20l-9 6-6-8Z" fill="#8a5a2b" />
        <path d="M63 108h13v5h-6v8h-7Z" fill="#9aa4ad" />
        <path d="M14 104h20v24H14Z" fill="#3d86c6" />
        <circle cx="24" cy="112" r="3.5" fill="#fff" />
        <path d="M18 122q6-8 12 0Z" fill="#fff" />
        <path d="M24 104V78" stroke="#3d86c6" strokeWidth="1.5" />
      </>
    ),
  },
  Panchayat: {
    ground: '#f7dd72',
    ink: '#225c34',
    title: ['PANCHAYAT'],
    top: true,
    art: (
      <>
        {hill('M0 120h100v30H0Z', '#b9763b')}
        <g fill="#2c3138">
          <path d="M34 50h34q5 0 5 6l-3 30H32l-3-30q0-6 5-6Z" />
          <path d="M30 92h42v7H30ZM49 99h4v16h-4ZM30 122l21-9 21 9-2 3-19-6-19 6Z" />
          <circle cx="32" cy="127" r="3" />
          <circle cx="51" cy="129" r="3" />
          <circle cx="70" cy="127" r="3" />
        </g>
        <path d="M51 41q4 0 4 9 0 12 6 21 5 9 0 16-4 6-11 6t-11-6q-4-7 1-16 6-9 6-21 0-9 5-9Z" fill="#7dbb4c" />
        <path d="M51 42q-1-6 5-8" fill="none" stroke="#225c34" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M46 72q-3 6-1 12" fill="none" stroke="#c8ec9b" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  'Breaking Bad': {
    ground: '#0f3d24',
    ink: '#f5e663',
    title: ['BREAKING', 'BAD'],
    largest: 24,
    art: (
      <>
        <path d="M43 12h14v4h-2v24l24 38q4 8-5 8H26q-9 0-5-8l24-38V16h-2Z" fill="#d6f2e2" fillOpacity=".28" stroke="#d6f2e2" strokeWidth="1.8" />
        <path d="M34 60h32l11 18q2 5-3 5H26q-5 0-3-5Z" fill="#33b5e5" />
        <path d="M33 80l3-12 7-4 4 9-4 8ZM47 81l4-15 8-2 5 9-6 8ZM62 82l4-9 6 2 3 6Z" fill="#c6f1ff" />
        <path d="M36 68l5 3 2 10M51 66l5 6 2 9" fill="none" stroke="#33b5e5" strokeWidth=".9" />
        <circle cx="47" cy="52" r="2.2" fill="#c6f1ff" />
        <circle cx="53" cy="44" r="1.5" fill="#c6f1ff" />
      </>
    ),
  },
  'Paatal Lok': {
    ground: '#f2c14e',
    ink: '#f2c14e',
    title: ['PAATAL', 'LOK'],
    largest: 24,
    art: (
      <>
        <circle cx="76" cy="17" r="8" fill="#fff4cf" />
        <path d="M0 32h16V20h9v12h12V12h10v20h53v118H0Z" fill="#c8662b" />
        {hill('M0 58h100v92H0Z', '#8c1f1f')}
        {hill('M0 88h100v62H0Z', '#1a0a0d')}
        <path d="M44 32h12v26h12v30h12v14H32V88h12V58H32v-6h12Z" fill="#1a0a0d" />
        <path d="M44 38h6M44 45h6M50 64h6M56 72h6M62 80h6" stroke="#f2c14e" strokeWidth="1.3" />
        <circle cx="61" cy="65.5" r="2.2" fill="#f2c14e" />
        <path d="M59 69h4v8l1.5 9h-2.300L61 79l-1.2 7h-2.300L59 77Z" fill="#f2c14e" />
      </>
    ),
  },
  'Samay Raina': {
    ground: '#14161c',
    ink: '#fff',
    title: ['SAMAY', 'RAINA'],
    largest: 24,
    art: (
      <>
        <g fill="#2b303c">
          {Array.from({ length: 8 }, (_, index) => (
            <rect key={index} x={(index % 4) * 25 + (index > 3 ? 12.5 : 0)} y={index > 3 ? 88 : 80} width="12.5" height="8" />
          ))}
        </g>
        {hill('M50-6L14 88h72Z', '#f7e7a6')}
        <path d="M34 88h33l-3-9q2-10 0-21-3-17-19-22l-2-7-4 7q-7 5-9 16l-6 10q0 5 5 6l5-2 8-1q-9 8-8 23Z" fill="#14161c" />
        <circle cx="42" cy="45" r="1.8" fill="#f7e7a6" />
      </>
    ),
  },
  'Tanmay Bhat': {
    ground: '#ff5a36',
    ink: '#fff',
    title: ['TANMAY', 'BHAT'],
    largest: 24,
    art: (
      <>
        <rect x="9" y="18" width="82" height="56" rx="6" fill="#1c1c22" />
        <path d="M43 34l20 12-20 12Z" fill="#fff" />
        <path d="M15 67h70" stroke="#5a5a66" strokeWidth="2" />
        <path d="M15 67h27" stroke="#ff5a36" strokeWidth="2" />
        <path d="M58 84h32v-20H52v14Z" fill="#ffd23d" />
        <text x="71" y="79" fontSize="12" textAnchor="middle" fill="#1c1c22">HA HA</text>
      </>
    ),
  },
  'Rohan Joshi': {
    ground: '#a63d2d',
    ink: '#ffe7c4',
    title: ['ROHAN', 'JOSHI'],
    largest: 26,
    art: (
      <>
        <path d="M0 12h100M0 24h100M0 36h100M0 48h100M0 60h100M0 72h100M0 84h100M20 0v12M60 0v12M40 12v12M80 12v12M20 24v12M60 24v12M40 36v12M80 36v12M20 48v12M60 48v12M40 60v12M80 60v12M20 72v12M60 72v12" stroke="#7d2a1e" strokeWidth="1.3" />
        <circle cx="50" cy="44" r="34" fill="#ffe7c4" fillOpacity=".28" />
        <path d="M49 48h2.500v40H49ZM36 88h28v3H36Z" fill="#1b1b1f" />
        <Mic x={56} y={30} tilt={24} />
      </>
    ),
  },
  'Madhur Virli': {
    ground: '#f3c9d8',
    ink: '#3a1140',
    title: ['MADHUR', 'VIRLI'],
    largest: 24,
    art: (
      <>
        <circle cx="50" cy="46" r="36" fill="#8f3fa8" />
        <path d="M33 78q-22 14-16-6t20 6 24 4 16 8" fill="none" stroke="#3a1140" strokeWidth="2.6" strokeLinecap="round" />
        <Mic x={62} y={28} tilt={36} fill="#3a1140" mesh="#ffe08a" />
        <path d="M80 14l5-6M86 24l8-2M70 8l1-7" stroke="#3a1140" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  'BB Ki Vines': {
    ground: '#2fb8a6',
    ink: '#fff',
    title: ['BB KI', 'VINES'],
    largest: 26,
    art: (
      <>
        <rect x="8" y="24" width="84" height="48" rx="8" fill="#10312d" />
        <rect x="16" y="28" width="68" height="40" rx="3" fill="#ffe08a" />
        <circle cx="12" cy="48" r="1.5" fill="#2fb8a6" />
        <g fill="#d98b5f">
          <circle cx="31" cy="53" r="8" />
          <circle cx="50" cy="51" r="8" />
          <circle cx="69" cy="53" r="8" />
        </g>
        <g fill="#10312d">
          <path d="M22.5 53q-1-11 8.5-11t8.5 11q-8-6-17 0Z" />
          <path d="M40 47h20v-3h-4q0-7-6-7t-6 7h-4Z" />
          <path d="M60 66q-3-24 9-24t9 24h-4q3-12-1-15-5 2-8 0-4 4-1 15Z" />
          <path d="M46 55q4-3 8 0-4 2-8 0Z" />
        </g>
        <path d="M27 56q4 4 8 0M65.5 57q3.5 3 7 0" fill="none" stroke="#10312d" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="77" cy="33.5" r="2.2" fill="#e0342c" />
      </>
    ),
  },
  'Munawar Faruqui': {
    ground: '#101a3a',
    ink: '#ffd98a',
    title: ['MUNAWAR', 'FARUQUI'],
    largest: 22,
    art: (
      <>
        <path d="M74 12a17 17 0 1 0 12 27 14 14 0 0 1-12-27Z" fill="#ffd98a" />
        <path d="M0 96V74h10V62h12v12h8V66q6-8 12 0v8h10V58h14v16h10V68h10v6h14v22Z" fill="#26376e" />
        <path d="M13 66h2v3h-2ZM55 63h2v3h-2ZM60 69h2v3h-2ZM80 78h2v3h-2ZM5 80h2v3H5ZM36 80h2v3h-2Z" fill="#ffd98a" />
        <Mic x={40} y={36} tilt={-14} fill="#05091a" mesh="#eef1ff" />
      </>
    ),
  },
}
