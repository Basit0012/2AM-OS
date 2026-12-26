import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import BootScreen from './components/boot/BootScreen'
import GameCursor from './components/cursor/GameCursor'
import Desktop from './components/desktop/Desktop'
import TrashProvider from './context/TrashProvider'
import WindowsProvider from './context/WindowsProvider'
import { firstScreenFilled } from './lib/firstScreen'

const BOOTED_KEY = 'macos:booted'

export default function App() {
  // null once the desktop is ready. A reload finishes the bar quickly instead of starting up all over again.
  const [boot, setBoot] = useState(() => ({ from: firstScreenFilled(), quick: Boolean(sessionStorage.getItem(BOOTED_KEY)) }))

  const finishBoot = () => {
    sessionStorage.setItem(BOOTED_KEY, '1')
    setBoot(null)
  }

  return (
    <MotionConfig reducedMotion="user">
      <WindowsProvider>
        <TrashProvider>
          <Desktop ready={!boot} onRestart={() => setBoot({ from: 0, quick: false })} />
        </TrashProvider>
      </WindowsProvider>
      <AnimatePresence>{boot && <BootScreen key="boot" {...boot} onDone={finishBoot} />}</AnimatePresence>
      <GameCursor />
    </MotionConfig>
  )
}
