import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/light'
import typescript from 'react-syntax-highlighter/dist/esm/languages/hljs/typescript'
import { profile, projects } from '../../config/profile'
import { profileSource } from './profileSource'
import { xcodeDark } from './xcodeDark'
import './profile.scss'

SyntaxHighlighter.registerLanguage('typescript', typescript)

export default function Profile() {
  return (
    <div className="profile">
      <SyntaxHighlighter language="typescript" style={xcodeDark}>
        {profileSource(profile, projects)}
      </SyntaxHighlighter>
    </div>
  )
}
