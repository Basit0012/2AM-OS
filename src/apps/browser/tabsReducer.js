// A tab is a list of visits and the place we are in it. An address of null is the start page.
// Every visit has its own id, so going back to a page or reloading it gives it a fresh frame.
let ids = 0
const visit = (address) => ({ id: ++ids, address })
const newTab = (address = null) => ({ id: ++ids, visits: [visit(address)], at: 0 })

export const init = () => {
  const tab = newTab()
  return { tabs: [tab], activeId: tab.id }
}

export const current = (tab) => tab.visits[tab.at]

const change = (state, id, edit) => ({ ...state, tabs: state.tabs.map((tab) => (tab.id === id ? edit(tab) : tab)) })

export function tabsReducer(state, action) {
  const id = action.id ?? state.activeId
  switch (action.type) {
    case 'new': {
      const tab = newTab(action.address)
      return { tabs: [...state.tabs, tab], activeId: tab.id }
    }
    case 'select':
      return { ...state, activeId: id }
    case 'close': {
      if (state.tabs.length === 1) return init()
      const index = state.tabs.findIndex((tab) => tab.id === id)
      const tabs = state.tabs.filter((tab) => tab.id !== id)
      return { tabs, activeId: id === state.activeId ? tabs[Math.min(index, tabs.length - 1)].id : state.activeId }
    }
    case 'visit':
      return change(state, id, (tab) => {
        const visits = [...tab.visits.slice(0, tab.at + 1), visit(action.address)]
        return { ...tab, visits, at: visits.length - 1 }
      })
    case 'move':
      return change(state, id, (tab) => {
        const at = Math.min(Math.max(tab.at + action.by, 0), tab.visits.length - 1)
        return { ...tab, at }
      })
    case 'reload':
      return change(state, id, (tab) => ({
        ...tab,
        visits: tab.visits.map((item, index) => (index === tab.at ? visit(item.address) : item)),
      }))
    default:
      return state
  }
}
