import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { FaApple } from 'react-icons/fa'
import { BsBatteryFull } from 'react-icons/bs'
import { MdWifi } from 'react-icons/md'
import { getApp } from '../../config/apps'
import { useWindows } from '../../context/windowsContext'
import Clock from './Clock'
import Menu from './Menu'
import { useMenus } from './useMenus'
import './menubar.scss'

const TITLES = [
  { id: 'apple', label: <FaApple aria-hidden />, name: 'Apple menu' },
  { id: 'app' }, // named after the app in front
  { id: 'file', label: 'File' },
  { id: 'view', label: 'View' },
  { id: 'go', label: 'Go' },
  { id: 'window', label: 'Window' },
  { id: 'help', label: 'Help' },
]

export default function MenuBar({ ready, onRestart }) {
  const [openId, setOpenId] = useState(null)
  const barRef = useRef(null)
  const { activeId } = useWindows()
  const menus = useMenus({ onRestart })

  const closeMenu = ({ refocus = false } = {}) => {
    if (refocus) barRef.current.querySelector(`[data-menu="${openId}"]`)?.focus()
    setOpenId(null)
  }

  const step = (direction) => {
    const visible = [...barRef.current.querySelectorAll('[data-menu]')].filter((node) => node.offsetParent)
    const index = visible.findIndex((node) => node.dataset.menu === openId)
    const next = visible.at((index + direction) % visible.length)
    next.focus()
    setOpenId(next.dataset.menu)
  }

  const onKeyDown = (event) => {
    if (!openId) return
    if (event.key === 'Escape') closeMenu({ refocus: true })
    else if (event.key === 'ArrowRight') step(1)
    else if (event.key === 'ArrowLeft') step(-1)
    else return
    event.preventDefault()
  }

  return (
    <motion.header
      className="menubar"
      initial={false}
      animate={{ y: ready ? 0 : '-100%' }}
      transition={{ duration: 0.6, delay: ready ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {openId && <div className="menubar__backdrop" onPointerDown={() => closeMenu()} />}
      <nav className="menubar__side" aria-label="Menu bar" ref={barRef} onKeyDown={onKeyDown}>
        {TITLES.map(({ id, label, name }) => (
          <div key={id} className={`menubar__menu menubar__menu--${id}`}>
            <button
              type="button"
              className="menubar__title"
              data-menu={id}
              aria-label={name}
              aria-haspopup="menu"
              aria-expanded={openId === id}
              onClick={() => setOpenId(openId === id ? null : id)}
              onPointerEnter={() => openId && setOpenId(id)}
            >
              {id === 'app' ? (getApp(activeId)?.label ?? 'Finder') : label}
            </button>
            <Menu open={openId === id} items={menus[id]} onClose={closeMenu} />
          </div>
        ))}
      </nav>
      <div className="menubar__side menubar__side--right">
        <BsBatteryFull className="menubar__battery" aria-hidden />
        <MdWifi className="menubar__wifi" aria-hidden />
        <Clock />
      </div>
    </motion.header>
  )
}
