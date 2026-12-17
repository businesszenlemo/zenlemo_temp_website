import React, { createContext, useCallback, useContext, useMemo, useState } from "react"

/**
 * Shares the enquiry form's service checkboxes with the rest of the page, so a
 * "Choose <package>" button further up can tick the matching box before the
 * anchor jump lands on the form.
 */
const ServiceSelectionContext = createContext({
  selected: [],
  toggle: () => {},
  select: () => {},
  clear: () => {},
})

// A package button whose label does not match a checkbox value verbatim.
const ALIASES = {
  "Meta Ads campaign support": "Meta ads",
}

export const ServiceSelectionProvider = ({ children }) => {
  const [selected, setSelected] = useState([])

  const select = useCallback(name => {
    const value = ALIASES[name] || name
    setSelected(prev => (prev.includes(value) ? prev : [...prev, value]))
  }, [])

  const toggle = useCallback((value, checked) => {
    setSelected(prev =>
      checked ? (prev.includes(value) ? prev : [...prev, value]) : prev.filter(v => v !== value)
    )
  }, [])

  const clear = useCallback(() => setSelected([]), [])

  const value = useMemo(() => ({ selected, select, toggle, clear }), [
    selected,
    select,
    toggle,
    clear,
  ])

  return (
    <ServiceSelectionContext.Provider value={value}>{children}</ServiceSelectionContext.Provider>
  )
}

export const useServiceSelection = () => useContext(ServiceSelectionContext)

export default ServiceSelectionContext
