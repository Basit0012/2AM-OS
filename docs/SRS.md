# Software Requirements Specification: 2AM OS

| | |
|---|---|
| Version | 1.0 |
| Date | 26 December 2026 |
| Reference project | [ankurdotio/mac-os](https://github.com/ankurdotio/mac-os/) at commit `8ac7211` |

## 1. Introduction

### 1.1 Purpose

This document says what the site must do and how to tell when it is done. It covers the features carried over from the reference project, the defects that are fixed on the way, and the animation work that goes beyond it.

### 1.2 Product summary

A personal site that looks and behaves like a macOS desktop, running in a browser. Visitors open apps from a dock. Each app is a draggable window that shows one part of the owner's work: projects, notes about the owner, photos, a resume, a playlist and a terminal.

### 1.3 Users

| User | Needs |
|---|---|
| Visitor (recruiter, client, developer) | Find projects, resume and contact details quickly, on any device |
| Owner | Change every personal detail in one file, without touching components |

### 1.4 Out of scope

Backend, login, a CMS, a file system, and saving window positions between visits.

## 2. Study of the reference project

### 2.1 What it contains

| Area | Behaviour in the reference |
|---|---|
| Desktop | Full-screen wallpaper, no scrolling |
| Menu bar | Apple logo, owner name, File, Window, Terminal, wifi icon, live clock. The menus are plain text |
| Dock | Eight icons. Five open windows, three open links (calendar, mail, LinkedIn). Hovered icon scales to 1.25, its neighbours to 1.1 |
| GitHub window | Project cards with image, title, description, tags and links |
| Note window | A text file shown as highlighted TypeScript |
| Resume window | An embedded PDF |
| Spotify window | An embedded playlist |
| Terminal window | Custom commands about the owner |
| Stack | React 19, Vite, Sass, react-rnd, react-syntax-highlighter, react-console-emulator |

### 2.2 Defects found, and the requirement that fixes each

| # | Defect | Fixed by |
|---|---|---|
| D1 | Yellow and green window buttons do nothing | FR-3.4, FR-3.5 |
| D2 | Clicking a window does not bring it to the front | FR-3.2 |
| D3 | Every window opens at the same point (300, 200) | FR-3.1 |
| D4 | Every window has the same hard-coded, misspelled title | FR-3.7 |
| D5 | Content is as tall as the whole window, so the end is cut off and hidden with padding | FR-3.8 |
| D6 | Dragging stalls when the pointer crosses the PDF or Spotify frame | FR-3.6 |
| D7 | Windows appear and vanish with no transition | Section 5 |
| D8 | Dock icons are `div`s, so they cannot be used from the keyboard | NFR-3 |
| D9 | Windows overflow on phones | NFR-2 |
| D10 | Personal details are repeated across components | FR-6.1 |

## 3. Functional requirements

### FR-1 Desktop and startup

- **FR-1.1** The desktop fills the viewport with the wallpaper and never scrolls.
- **FR-1.2** A startup screen (logo and progress bar) plays once per browser session. A click or key press skips it. Its bar starts to fill before any code has loaded, and a reload only finishes it quickly.
- **FR-1.3** A Projects folder, Resume.pdf and a Skills folder sit on the desktop. One click selects, two open. A tap or Enter opens at once.
- **FR-1.4** Desktop files can be dragged anywhere on the desktop. Dropping one on the Trash, or in its open window, throws it away. The Delete key does the same.

### FR-2 Menu bar and dock

- **FR-2.1** The menu bar shows the logo, the name of the app in front (Finder when there is none), File, View, Go, Window, Help, a wifi icon, and a clock in the format `Sat Dec 26 3:04 PM`.
- **FR-2.2** Each menu opens on click. While one is open, hovering another switches to it. Escape or a click outside closes it.
- **FR-2.3** Menu commands act on the app. Commands with nothing to act on are disabled.
- **FR-2.4** The dock shows Projects, Browser, Notes, Photos, Profile, Resume, Spotify, Terminal, Calendar, Mail and LinkedIn, then a divider and the Trash. The calendar icon shows today's date. On a phone too narrow for one row of icons, the dock has two.
- **FR-2.5** Clicking an app opens it, restores it if minimised, or focuses it if already open.
- **FR-2.6** Every dock icon opens a window on this site. None sends the visitor to a page that asks them to sign in.
- **FR-2.7** A dot marks running apps, and a label names the hovered item.
- **FR-2.8** The battery shows the visitor's real charge, and changes as they plug in, unplug or run low. Browsers that don't share it (Safari and Firefox) show no battery. Phones leave it out to save room.

### FR-3 Window management

- **FR-3.1** New windows open in a cascade, inside the viewport.
- **FR-3.2** Clicking anywhere in a window brings it to the front. Only the front window looks active.
- **FR-3.3** Red closes the window.
- **FR-3.4** Yellow minimises it to its dock icon. The app keeps running, so terminal history and music survive.
- **FR-3.5** Green, or a double-click on the title bar, switches between full size and the previous size.
- **FR-3.6** Windows drag by the title bar and resize from any edge, including across embedded frames. A title bar can never be lost off-screen.
- **FR-3.7** Each window has its own title.
- **FR-3.8** Content scrolls inside the space under the title bar and is never cut off.
- **FR-3.9** An app that fails to load shows a message in its own window. The rest of the desktop keeps working.

### FR-4 Apps

- **FR-4.1 Projects** A Finder-style window with a sidebar for all projects, software and games. Each project has a cover, title, dates, description, tools, and links to code and a demo where they exist. A cover that fails to load is replaced.
- **FR-4.2 Profile** The owner's profile shown as highlighted TypeScript, generated from the profile data.
- **FR-4.3 Resume** The software and games resumes, each in a designed and a plain version, drawn by the site so they scroll in every browser, with text that can be selected and links that work. They load from the portfolio's repo, so a CV updated there updates here. A copy on this site is used when that fails. Links open or download the PDF.
- **FR-4.4 Spotify** Laid out like the Spotify app: a library, the playlist with its covers and song lengths, a queue, search, and a bar with shuffle, previous, play, next, repeat and a position slider. Spotify's own player stays in view and makes the sound. It plays full songs to visitors logged in to Spotify in the same browser and short previews to everyone else, and the window says so. The song list is copied from the public playlist before each build, and the last copy is kept if Spotify can't be reached.
- **FR-4.5 Terminal** See FR-5.
- **FR-4.6 LinkedIn** The profile's headline, about, education, certificates and skills, readable without an account, with a link for people who want to connect.
- **FR-4.7 Mail** A message to the owner, finished in the visitor's mail app or Gmail. The address can be copied.
- **FR-4.8 Calendar** A month view with today marked, and the projects and studies of the month shown.
- **FR-4.9 Trash** Lists the files thrown away and can put them back. Trying to delete one, or empty the Trash, is refused with a joke. Insisting brings new jokes, then the file returns to the desktop. Nothing is ever deleted.

- **FR-4.10 Browser** Tabs, an address bar, Back, Forward and Reload. Typing a web address opens the site, and anything else searches Google. Back and Forward also follow links clicked inside a page. A new tab shows the time, a search box and nine sites that need no account. The first is the portfolio: its own page here until it is online, then the real site. Sites known to refuse being shown inside another site are named, with a link that opens them in a real tab, and every page has that link too. YouTube videos and playlists play from a pasted link, because YouTube keeps the rest of its site out of other sites. A page can't take over the tab this site is in.
- **FR-4.11 Notes** A list of notes beside the open one, with a search. The notes hold the owner's story, the places they lived, and favourite movies, series, games, sports, songs and comedians. Movies, series and comedians have small posters drawn for this site, and visitors can stamp the ones they have seen, which nothing records. Places are layered scenes to step or travel through. Where the owner lives now is left out. A narrow window shows the list or the note, with a way back.
- **FR-4.12 Photos** Photos the owner took, in albums. Every photo keeps its shape in the grid. Opening one shows it with its caption, and the arrow keys or buttons move to the next. No photo shows a readable face, number plate or home.

### FR-5 Terminal

- **FR-5.1** Commands: `help`, `about`, `skills`, `projects`, `education`, `certificates`, `contact`, `github`, `resume`, `social`, `echo`, `open`, `date`, `clear`.
- **FR-5.2** Up and Down walk the command history. Tab completes a command. Ctrl+L clears.
- **FR-5.3** An unknown command prints an error that points to `help`.

### FR-6 Content

- **FR-6.1** All personal content lives in `src/config/profile.js`. The only exceptions are the resume PDFs. No phone number, home address or private email is published.

## 4. Non-functional requirements

- **NFR-1 Performance** Animations use `transform` and `opacity` wherever possible. The dock and menu bar look like frosted glass by using a wallpaper that was blurred once, never a live blur. App code loads on first open.
- **NFR-2 Responsive** Usable from 360 px up. Below 768 px windows fill the screen and dragging is off.
- **NFR-3 Accessibility** Every control is reachable by keyboard, has a name and shows focus. With `prefers-reduced-motion`, movement is replaced by short fades.
- **NFR-4 Browsers** Current Chrome, Edge, Firefox and Safari.
- **NFR-5 Quality** `npm run lint` and `npm run build` pass, with no console errors from the app.

## 5. Animation specification

| ID | Moment | Motion |
|---|---|---|
| A1 | Startup | Logo fades in, bar fills, screen dissolves. Wallpaper settles from 1.08 to 1 |
| A2 | Desktop reveal | Menu bar slides down. Dock springs up and its icons arrive one after another |
| A3 | Dock magnification | Icons grow by their distance from the pointer, on a spring |
| A4 | App launch | The dock icon bounces |
| A5 | Open, minimise, restore | Genie effect: the window is warped into or out of its dock icon. It can reverse midway |
| A6 | Close | The window shrinks slightly and fades |
| A7 | Zoom | Size and position ease between the two states |
| A8 | Focus and drag | Shadow deepens and window buttons take colour |
| A9 | Menus and dock labels | Quick scale and fade from the anchor |
| A10 | App content | Projects arrive in a quick stagger once their window has landed |
| A11 | Trash | The bin grows as a file comes near and squashes as it swallows one. Files fly back out to the desktop |
| A12 | Refusal | The box pops in, then shakes its head. The delete button shrinks each time |
| A13 | Battery | The level refills on a spring and the bolt pops in when the charger is connected |
| A14 | Tab icon | The C sweeps round and its dot pops in, once, as the site opens. With reduced motion it is simply there |
| A15 | Browser | Tabs grow and shrink as they open and close. The start page's sites arrive one after another |
| A16 | Cursor | A pixel arrow turns into a hand over links with a quick pop, and shrinks a little while pressed. Mouse only |

## 6. Architecture

```
src/
  main.jsx            entry
  App.jsx             startup screen, then the desktop
  config/
    profile.js        all personal content
    apps.js           registry: id, title, icon, default size, component
    files.js          the files on the desktop
    roasts.js         what the Trash says when someone tries to delete them
    cursor.js         which hand the cursor shows over links
    sites.js          the browser's start page, and the sites that refuse to open in it
  context/            window state (reducer), Trash state, and their hooks
  hooks/              viewport size, battery
  lib/genie.js        maths for the genie warp
  lib/liveIcon.js     draws the tab icon in as the site opens
  components/
    boot/  desktop/  dock/  icons/  menubar/  window/
  apps/
    browser/  calendar/  linkedin/  mail/  notes/  photos/  profile/  projects/  resume/  spotify/  terminal/  trash/
  styles/             tokens and global styles
```

- **Window state** is one reducer: the list of windows (id, minimised, zoomed) in stacking order. The last visible entry is the active window.
- **A new app** takes one component and one entry in `apps.js`. The dock, menus, terminal and window manager read the registry.

| Library | Why |
|---|---|
| motion | Springs, presence and interruptible animation |
| react-rnd | Drag and resize, as in the reference |
| react-icons | The same icon sets as the reference, from their published package |
| react-syntax-highlighter | Note app, as in the reference |

`react-console-emulator` is dropped. A small terminal component gives history, completion and links to the other apps.

## 7. Acceptance checklist

1. Each app opens from the dock, shows its content and closes.
2. A minimised terminal still has its history after being restored.
3. With three windows open, clicking the rear one brings it to the front.
4. Zoom returns a window to its exact previous size and position.
5. A window drags smoothly across the Resume and Spotify frames.
6. At 375 x 812 every app is readable and closable.
7. With reduced motion on, nothing flies, bounces or warps.
8. A file dropped on the Trash shows up in it, can't be deleted, and comes back to the desktop.
9. The battery matches the laptop's, on charge and off it.
10. Lint and build pass, and the console shows no errors from the app.
