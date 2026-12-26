import { createContext, useContext } from 'react'

export const TrashContext = createContext(null)

export const useTrash = () => useContext(TrashContext)
