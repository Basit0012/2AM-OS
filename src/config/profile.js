// Everything personal lives in this file, apart from the PDFs named under `resumes`.
// The facts match Desktop/Basit-Portfolio (cv/facts.mjs and src/content/data.ts), so change both together.
// This site is public: no phone number, home address or private email here.

const github = 'https://github.com/Basit0012'
const repo = (name) => `${github}/${name}`
const liveCv = (file) => `https://raw.githubusercontent.com/Basit0012/Basit-Portfolio/main/public/cv/${file}`

export const profile = {
  name: 'Basit',
  fullName: 'Md Abdul Basit',
  handle: 'basit', // used in the terminal prompt and window titles
  role: 'Software developer',
  about:
    'Final-year computer science student from Hyderabad. I build web systems, AI agents and Unity games, and test the parts that usually break.',
  availability: 'Open to internships and freelance work',
  location: 'Hyderabad, India',
  email: 'basitworks144@gmail.com',

  links: {
    github,
    linkedin: 'https://www.linkedin.com/in/md-abdul-basit18/',
    x: 'https://x.com/basitxek',
    youtube: 'https://www.youtube.com/@CodexBasit',
  },

  // The last part of a playlist's address in Spotify. The playlist has to be public.
  spotifyPlaylist: '7dOZBg1QwQ77twREnpBVC1',

  // `live` is the PDF in the portfolio's repo, so a CV pushed there shows up here by itself.
  // `copy` is a spare in public/, used only when `live` can't be reached.
  // The first design of each resume is the one shown first.
  resumes: [
    {
      id: 'software',
      label: 'Software',
      designs: [
        { id: 'designed', label: 'Designed', live: liveCv('Md_Abdul_Basit_Software_Developer.pdf'), copy: '/resume-software-designed.pdf' },
        { id: 'plain', label: 'Plain', live: liveCv('Md_Abdul_Basit_Resume_Software_Engineer.pdf'), copy: '/resume-software.pdf' },
      ],
    },
    {
      id: 'games',
      label: 'Games',
      designs: [
        { id: 'designed', label: 'Designed', live: liveCv('Md_Abdul_Basit_Unity_Game_Developer.pdf'), copy: '/resume-games-designed.pdf' },
        { id: 'plain', label: 'Plain', live: liveCv('Md_Abdul_Basit_Resume_Game_Developer.pdf'), copy: '/resume-games.pdf' },
      ],
    },
  ],

  skills: {
    languages: ['Python', 'TypeScript', 'JavaScript', 'C++', 'C#', 'SQL'],
    web: ['React', 'Node.js', 'Express', 'Django', 'Socket.IO'],
    data: ['PostgreSQL', 'MongoDB', 'Supabase'],
    ai: ['LLM agents', 'RAG', 'LangChain', 'LangGraph'],
    games: ['Unity 6', 'URP', 'NavMesh', 'HLSL', 'Blender'],
    tools: ['pytest', 'Vitest', 'Playwright', 'Git', 'GitHub Actions', 'Docker', 'Postman'],
  },

  education: [
    {
      school: 'Lovely Professional University',
      degree: 'B.Tech in Computer Science and Engineering',
      period: 'Aug 2023 - May 2027',
    },
  ],

  certificates: [
    { name: 'Oracle Cloud Infrastructure AI Foundations Associate', by: 'Oracle, May 2026' },
    { name: 'Oracle Data Platform Foundations Associate', by: 'Oracle, May 2026' },
    { name: 'Data Structures and Algorithms, 70 hours', by: 'CipherSchools, 2025' },
    { name: 'User Experience (UX) Design Principles, one-day workshop', by: 'World Technocon at IIT Roorkee, 2025' },
    { name: 'Computer Communications Specialization', by: 'University of Colorado on Coursera, 2024' },
  ],

  problemSolving: 'More than 195 problems solved on LeetCode and GeeksforGeeks, mostly in C++',
}

// `group` is 'software' or 'games'. `repo` and `demo` are both optional.
export const projects = [
  {
    id: 'metriverify',
    group: 'software',
    title: 'MetriVerify',
    period: 'Dec 2026',
    description:
      'Takes a shop’s weighing scale from application to inspection to a signed certificate anyone can check by QR code. Change one detail and the scan fails. Team capstone with 259 automated tests.',
    image: '/projects/metriverify.webp',
    tags: ['React', 'TypeScript', 'Express', 'Supabase'],
    repo: repo('Capstone-149'),
    demo: 'https://metriverify-fawn.vercel.app',
  },
  {
    id: 'hostel-allocation',
    group: 'software',
    title: 'Hostel Allocation',
    period: 'Sep - Dec 2026',
    description:
      'Matches roommates on seven weighted habits and allots beds across 14 hostels. If two students ask for the same bed in the same second, only one gets it. Two-person team, most of the code mine.',
    image: '/projects/hostel-allocation.webp',
    tags: ['Django', 'PostgreSQL', 'React', 'TypeScript'],
    repo: repo('Hostel-Allocation-and-Roommate-Matching'),
  },
  {
    id: 'delvo',
    group: 'software',
    title: 'Delvo',
    period: 'Sep - Dec 2026',
    description:
      'An AI research assistant that decides whether to answer from memory, search the web or read your files. Every source number is checked against what it really found.',
    image: '/projects/delvo.webp',
    tags: ['Node.js', 'MongoDB', 'Socket.IO', 'LangChain'],
    repo: repo('Delvo-Conversational-AI-Research-Assistant'),
  },
  {
    id: 'investment-agent',
    group: 'software',
    title: 'Investment Research Agent',
    period: '2026',
    description:
      'One AI argues for a company, one argues against, and a third judges. Running both sides at once cut the wait from 12-15 seconds to 6-8. Built for an internship assignment.',
    image: '/projects/investment-agent.webp',
    tags: ['Next.js', 'TypeScript', 'LangGraph'],
  },
  {
    id: 'endless-hallway',
    group: 'games',
    title: 'The Endless Hallway',
    period: 'Sep - Dec 2026',
    description:
      'First-person horror. Walk one hotel corridor eight times and spot what changed, while an enemy checks whether you can see it. 147 automated tests.',
    image: '/projects/endless-hallway.webp',
    tags: ['Unity 6', 'C#', 'URP', 'Blender'],
    repo: repo('Game/tree/feat/production-vertical-slice'),
    demo: repo('Game/blob/feat/production-vertical-slice/docs/the-endless-hallway-gameplay.mp4'),
    demoLabel: 'Gameplay video',
  },
  {
    id: 'magma-ridge',
    group: 'games',
    title: 'Magma Ridge',
    period: 'Sep 2026',
    description:
      'Off-road driving through a volcanic valley, with seven gates and lava that eats away at your 4x4. Every wheel has its own spring and damper.',
    image: '/projects/magma-ridge.webp',
    tags: ['Unity 6', 'C#', 'Physics'],
    repo: repo('Magma-Ridge-Off-Road-Simulator'),
    demo: repo('Magma-Ridge-Off-Road-Simulator/blob/main/docs/magma-ridge-gameplay.mp4'),
    demoLabel: 'Gameplay video',
  },
  {
    id: 'relic-dash',
    group: 'games',
    title: 'Relic Dash',
    period: 'Nov 2026',
    description:
      'Collect three relics before the island’s guardian catches you. The island is generated when the game starts, and the guardian runs on a behaviour tree.',
    image: '/projects/relic-dash.webp',
    tags: ['Unity 6', 'C#', 'NavMesh', 'HLSL'],
    repo: repo('Game-Navmesh'),
  },
  {
    id: 'hollow-loop',
    group: 'games',
    title: 'Hollow Loop',
    period: 'May 2026',
    description:
      'A short horror story told in Hinglish and made in a week. A taxi drives itself to a village that is on no map, then hands control to you.',
    image: '/projects/hollow-loop.webp',
    tags: ['Unity 6', 'C#'],
    repo: repo('HollowLoop'),
  },
  {
    id: 'vehicle-renting',
    group: 'software',
    title: 'Vehicle Renting System',
    period: 'Aug 2026',
    description:
      'Rent a car, bike or truck by the day and get a receipt. A console app of eight classes, with no outside libraries.',
    image: '/projects/vehicle-renting.webp',
    tags: ['C++17', 'OOP'],
    repo: repo('Rental-Vehicle-System'),
  },
  {
    id: 'contexa-os',
    group: 'software',
    title: 'Contexa OS',
    period: 'Dec 2026',
    description:
      'This site. A Mac-style desktop in the browser with draggable windows, a magnifying dock and a working terminal.',
    image: '/projects/contexa-os.webp',
    tags: ['React', 'Motion', 'Sass', 'Vite'],
    repo: repo('Contexa-OS'),
  },
]
