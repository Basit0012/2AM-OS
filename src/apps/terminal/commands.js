import { apps, getApp } from '../../config/apps'
import { profile, projects } from '../../config/profile'

const capitalise = (word) => (word === 'ai' ? 'AI' : word[0].toUpperCase() + word.slice(1))
const visit = (url) => window.open(url, '_blank', 'noopener')

export const welcome = () => {
  const now = new Date()
  return `Last login: ${now.toDateString().slice(0, 10)} ${now.toTimeString().slice(0, 8)} on ttys000

This terminal works. Try:
  about      who I am
  projects   what I have built
  skills     what I work with
  contact    how to reach me
  help       every command`
}

/**
 * Each command returns the text to print. `open` launches another app.
 * `clear` is handled by the terminal itself.
 */
export const commands = {
  help: {
    summary: 'List every command',
    run: () =>
      Object.entries(commands)
        .map(([name, { usage, summary }]) => `${(usage ?? name).padEnd(14)}${summary}`)
        .join('\n'),
  },
  about: {
    summary: 'About me',
    run: () => `${profile.fullName}, ${profile.role}\n${profile.about}\n${profile.availability}.`,
  },
  skills: {
    summary: 'Technical skills',
    run: () =>
      Object.entries(profile.skills)
        .map(([area, items]) => `${`${capitalise(area)}:`.padEnd(12)}${items.join(', ')}`)
        .join('\n'),
  },
  projects: {
    summary: 'Things I have built',
    run: () =>
      projects.map(({ title, tags }, index) => `${`${index + 1}.`.padEnd(4)}${title} (${tags.join(', ')})`).join('\n'),
  },
  education: {
    summary: 'Where I study',
    run: () =>
      profile.education.map(({ school, degree, period }) => `${degree}\n${school} (${period})`).join('\n\n'),
  },
  certificates: {
    summary: 'Courses and certificates',
    run: () => profile.certificates.map(({ name, by }) => `- ${name}\n  ${by}`).join('\n'),
  },
  contact: {
    summary: 'Contact details',
    run: () => `Email:    ${profile.email}\nLocation: ${profile.location}`,
  },
  social: {
    summary: 'Social links',
    run: () =>
      [
        `Website:  ${profile.links.website}`,
        `GitHub:   ${profile.links.github}`,
        `LinkedIn: ${profile.links.linkedin}`,
        `X:        ${profile.links.x}`,
        `YouTube:  ${profile.links.youtube}`,
      ].join('\n'),
  },
  github: {
    summary: 'Open my GitHub profile',
    run: () => {
      visit(profile.links.github)
      return 'Opening GitHub…'
    },
  },
  website: {
    summary: 'Open my main portfolio',
    run: () => {
      visit(profile.links.website)
      return 'Opening my portfolio…'
    },
  },
  resume: {
    summary: 'Open my resume',
    run: (_, { open }) => {
      open('resume')
      return 'Opening my resume…'
    },
  },
  open: {
    summary: 'Open an app by name',
    usage: 'open <app>',
    run: ([name = ''], { open }) => {
      const app = getApp(name.toLowerCase())
      if (!app) return `Usage: open <app>\nApps: ${apps.map(({ id }) => id).join(', ')}`
      if (app.component) open(app.id)
      else if (app.href.startsWith('mailto:')) window.location.assign(app.href)
      else visit(app.href)
      return `Opening ${app.label}…`
    },
  },
  echo: {
    summary: 'Print some text',
    usage: 'echo <text>',
    run: (args) => args.join(' '),
  },
  date: {
    summary: 'Current date and time',
    run: () => new Date().toString(),
  },
  clear: {
    summary: 'Clear the screen',
    run: () => '',
  },
}

export function runCommand(line, context) {
  const [name, ...args] = line.trim().split(/\s+/)
  if (!name) return { output: '' }
  if (!Object.hasOwn(commands, name)) {
    return { output: `zsh: command not found: ${name}\nType 'help' to see every command.`, failed: true }
  }
  return { output: commands[name].run(args, context) }
}

/** The completed line, or null when nothing matches. */
export function complete(line) {
  const [name, partial] = line.trimStart().split(/\s+/)
  if (partial !== undefined) {
    if (name !== 'open') return null
    const match = apps.find(({ id }) => id.startsWith(partial.toLowerCase()))
    return match ? `open ${match.id}` : null
  }
  const match = name && Object.keys(commands).find((command) => command.startsWith(name))
  return match ? `${match} ` : null
}
