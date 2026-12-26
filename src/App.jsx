import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import BootScreen from './components/boot/BootScreen'
import Desktop from './components/desktop/Desktop'
import WindowsProvider from './context/WindowsProvider'

const BOOTED_KEY = 'macos:booted'

export default function App() {
  const [booting, setBooting] = useState(() => !sessionStorage.getItem(BOOTED_KEY))

  const finishBoot = () => {
    sessionStorage.setItem(BOOTED_KEY, '1')
    setBooting(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <WindowsProvider>
        <Desktop ready={!booting} onRestart={() => setBooting(true)} />
      </WindowsProvider>
      <AnimatePresence>{booting && <BootScreen key="boot" onDone={finishBoot} />}</AnimatePresence>
    </MotionConfig>
  )
}
