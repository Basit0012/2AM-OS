import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './styles/global.scss'
import App from './App.jsx'
import { startLiveIcon } from './lib/liveIcon'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

startLiveIcon()
