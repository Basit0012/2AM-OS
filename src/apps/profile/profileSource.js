// Writes the profile out as TypeScript, so the note is always in step with the config.

const quote = (text) => `'${text.replaceAll("'", "\\'")}'`
const list = (items) => `[${items.map(quote).join(', ')}]`
const lines = (items, write) => items.map(write).join('\n')

const heading = (title) => `// ${'-'.repeat(32)}\n// ${title}\n// ${'-'.repeat(32)}`

export const profileSource = (profile, projects) => `/**
 * @file    profile.config.ts
 * @author  ${profile.fullName}
 * @summary ${profile.role}
 */

${heading('1. About')}

const about: Developer = {
  name: ${quote(profile.fullName)},
  role: ${quote(profile.role)},
  location: ${quote(profile.location)},
  email: ${quote(profile.email)},
  status: ${quote(profile.availability)},
}

// ${profile.about.replaceAll('. ', '.\n// ')}

${heading('2. Skills')}

const skills: Record<string, string[]> = {
${lines(Object.entries(profile.skills), ([area, items]) => `  ${area}: ${list(items)},`)}
}

// ${profile.problemSolving}

${heading('3. Projects')}

const projects = new Map<string, string>([
${lines(projects, ({ title, period }) => `  [${quote(title)}, ${quote(period)}],`)}
])

${heading('4. Education')}

const education: Degree[] = [
${lines(
  profile.education,
  ({ school, degree, period }) => `  {
    school: ${quote(school)},
    degree: ${quote(degree)},
    period: ${quote(period)},
  },`,
)}
]

${heading('5. Certificates')}

const certificates = new Map<string, string>([
${lines(profile.certificates, ({ name, by }) => `  [${quote(name)}, ${quote(by)}],`)}
])

export default { about, skills, projects, education, certificates }
`
