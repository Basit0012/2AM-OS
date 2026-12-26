import { createContext, useContext } from 'react'

export const WindowsContext = createContext(null)

export const useWindows = () => useContext(WindowsContext)
