import { useMemo, useReducer } from 'react'
import { WindowsContext } from './windowsContext'
import { getActiveId, windowsReducer } from './windowsReducer'

export default function WindowsProvider({ children }) {
  const [windows, dispatch] = useReducer(windowsReducer, [])

  const actions = useMemo(() => {
    // Dock icon elements by app id. Windows fly to and from them.
    const dockIcons = new Map()
    return {
      open: (id) => dispatch({ type: 'open', id }),
      focus: (id) => dispatch({ type: 'focus', id }),
      minimize: (id) => dispatch({ type: 'minimize', id }),
      toggleZoom: (id) => dispatch({ type: 'toggleZoom', id }),
      close: (id) => dispatch({ type: 'close', id }),
      closeAll: () => dispatch({ type: 'closeAll' }),
      setDockIcon: (id, node) => dockIcons.set(id, node),
      getDockIcon: (id) => dockIcons.get(id),
    }
  }, [])

  const value = useMemo(
    () => ({ windows, activeId: getActiveId(windows), ...actions }),
    [windows, actions],
  )

  return <WindowsContext value={value}>{children}</WindowsContext>
}
