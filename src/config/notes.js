// The notes in the Notes app, in order. This site is public, so nothing private goes here.
// A line of a note is one of:
//   'text'                  a paragraph
//   { heading: 'text' }     a heading
//   { list: [...] }         a plain list; an item can be ['name', 'said beside it']
//   { seen: [...], all }    posters visitors stamp when they've seen them; `all` is said once every one is stamped
//   { posters: [...] }      posters to look at. New names need a drawing in apps/notes/posters/art.jsx
//   { places: true }        the places in places.js
//   { quote, says }         a line in another language, and what it says
//   { open: 'appId', label } a button that opens an app
export const notes = [
  {
    id: 'about',
    title: 'Me, at 2am',
    pinned: true,
    lines: [
      'I’m Basit. I study computer science, and I build web systems, AI agents and Unity games. That is the version in the Resume window. This is the rest of it.',
      { posters: ['The Lunchbox', 'The Family Man', 'Karwaan', 'Sam Bahadur', 'Samay Raina'] },
      'The site is named after my playlist, 2am in delhi. What I do at that hour depends on my mood. It can be songs with the lights off, a bit of code, one more mission in GTA, or a Passenger Paramvir vlog, where somebody else does the travelling.',
      { quote: 'कोई जागे, कोई सोता है', says: 'Someone’s awake, someone’s asleep. You can guess which one I am.' },
      'When I do get out, I take photos of roads, mountains and the sea.',
      { open: 'photos', label: 'See my photos' },
      { open: 'spotify', label: 'Play the playlist' },
    ],
  },
  {
    id: 'places',
    title: 'Places I’ve lived',
    lines: ['I moved a lot. The scenes are drawings, and the pinned photos are mine.', { places: true }],
  },
  {
    id: 'movies',
    title: 'Movies',
    lines: [
      'My all-time favourite is Karwaan. Kadam, a song from it, is on my playlist too.',
      { heading: 'Army movies' },
      'I’ve watched them all and loved every one. Bring one to the front, then tap it if you’ve seen it.',
      { seen: ['Lakshya', 'Border', 'Uri: The Surgical Strike', 'Shershaah', 'Sam Bahadur'], all: 'All five. We’d get along.' },
      { heading: 'In English' },
      { seen: ['Taxi Driver', 'American Psycho', 'Fight Club'], all: 'All three. We don’t talk about the last one.' },
      { heading: 'For quiet nights' },
      { seen: ['Karwaan', 'The Lunchbox', 'Kho Gaye Hum Kahan'], all: 'Good taste. No notes.' },
      { heading: 'For loud ones' },
      { seen: ['Dhamaal', 'Golmaal', '3 Idiots'], all: 'I’m an engineering student. 3 Idiots counts as coursework.' },
      { heading: 'Brain rot, but fun' },
      { seen: ['Singh Is Bling'], all: 'You too? Then we both lost a few brain cells.' },
    ],
  },
  {
    id: 'series',
    title: 'Series',
    lines: [
      'My favourite is The Family Man.',
      { seen: ['The Family Man', 'Panchayat', 'Breaking Bad', 'Paatal Lok'], all: 'All four. Your weekends were gone too.' },
    ],
  },
  {
    id: 'games',
    title: 'Games',
    lines: [
      'I played GTA V from 2020 until June 2025. That is longer than my degree.',
      { heading: 'Rockstar' },
      { list: ['GTA V', 'GTA San Andreas', 'GTA Vice City', ['GTA VI', 'on the PS5']] },
      { heading: 'Everything else' },
      {
        list: [
          'Marvel’s Spider-Man Remastered',
          'Spider-Man: Miles Morales',
          'The Last of Us Part I',
          ['Granny', 'all of them'],
          ['Valorant', 'only a little, and I blame the Mumbai server'],
        ],
      },
      'I make games too. Those are in Projects.',
      { open: 'projects', label: 'See my games' },
    ],
  },
  {
    id: 'sports',
    title: 'Sports',
    lines: [
      { heading: 'Badminton' },
      'Silver medal, three years in a row.',
      { heading: 'Swimming' },
      'The one I love most.',
      { heading: 'Also played' },
      { list: ['Basketball', 'Cricket', 'Football', 'Volleyball'] },
    ],
  },
  {
    id: 'songs',
    title: 'Songs on repeat',
    lines: [
      'What my YouTube history says I played most, June to December 2026.',
      { heading: 'Ghazals and old songs' },
      {
        list: [
          ['Apni Dhun Mein Rehta Hoon', 'Ghulam Ali'],
          ['Hungama Hai Kyon Barpa', 'Ghulam Ali'],
          ['Chupke Chupke Raat Din', 'Ghulam Ali'],
          ['Sanson Ki Mala Pe', 'Nusrat Fateh Ali Khan'],
          ['Kal Chaudhvin Ki Raat Thi', 'Jagjit Singh'],
          ['Mere Mehboob Qayamat Hogi', 'Kishore Kumar'],
        ],
      },
      { heading: 'Haryanvi' },
      {
        list: [
          ['Bandook Chalgi', 'Sapna Chaudhary and Narender Bhagana'],
          ['Warning', 'Addi Kalyan'],
          ['Maruti', 'Dhanda Nyoliwala'],
          ['Champ', 'Vikram Sarkar'],
        ],
      },
      { heading: 'Punjabi' },
      {
        list: [
          ['Bolve', 'Sukshinder Shinda'],
          ['Udeekan Vich', 'Armaan Bedil'],
          ['High on You', 'Jind Universe'],
          ['Never Fold', 'Sidhu Moose Wala'],
        ],
      },
      { heading: 'Everything else' },
      {
        list: [
          ['Binte Dil', 'Arijit Singh'],
          ['Rakhlo Tum Chupaake', 'Arpit Bala'],
          ['Aadat', 'Atif Aslam'],
          ['Kadam', 'Prateek Kuhad'],
          ['Harleys in Hawaii', 'Katy Perry'],
          ['we fell in love in october', 'girl in red'],
        ],
      },
      { open: 'spotify', label: 'Open my playlist' },
    ],
  },
  {
    id: 'comedy',
    title: 'People who make me laugh',
    lines: [
      { posters: ['Samay Raina', 'Munawar Faruqui', 'Tanmay Bhat', 'Rohan Joshi', 'Madhur Virli', 'BB Ki Vines'] },
      'Throw a file in the Trash here and try to delete it. The answer you get is partly their fault.',
      { open: 'trash', label: 'Open the Trash' },
    ],
  },
]
