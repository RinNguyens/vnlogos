// Dark (lacquer) by default; the toggle switches to light and remembers it under "vn-theme",
// the same key the old site used. The class on <html> is set before paint by an inline script
// in __root.tsx, so there is no flash.
import { useEffect, useState } from "react"

export type Theme = "dark" | "light"

const read = (): Theme =>
  typeof document === "undefined" || document.documentElement.classList.contains("dark") ? "dark" : "light"

export function useTheme(): Theme {
  const [theme, setCurrent] = useState<Theme>("dark")
  useEffect(() => {
    setCurrent(read())
    const mo = new MutationObserver(() => setCurrent(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [])
  return theme
}

export function setTheme(next: Theme) {
  document.documentElement.classList.toggle("dark", next === "dark")
  document.documentElement.style.colorScheme = next
  try {
    localStorage.setItem("vn-theme", next)
  } catch {
    /* private mode */
  }
}

/** Runs in <head> before anything paints. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("vn-theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light"}}catch(e){}`
