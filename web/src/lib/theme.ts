// Light (ink on paper) by default. The header's theme button flips between light and dark. The old menu
// could also pick "system", which follows the device's light or dark setting; a pick of it left in a
// browser keeps working until the next click. The pick is remembered under "vn-theme", the same key
// the old site used. The class on <html> (which the button's icon reads) is set before paint by an
// inline script in __root.tsx, so there is no flash.
import { useEffect, useState } from "react"

export type Theme = "dark" | "light"
export type ThemePick = Theme | "system"

const LIGHT = "(prefers-color-scheme: light)"
const read = (): Theme =>
  typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"

function storedPick(): ThemePick {
  try {
    const t = localStorage.getItem("vn-theme")
    return t === "dark" || t === "system" ? t : "light"
  } catch {
    return "light"
  }
}

function paint(t: Theme) {
  document.documentElement.classList.toggle("dark", t === "dark")
  document.documentElement.style.colorScheme = t
}
const resolve = (p: ThemePick): Theme => (p === "system" ? (matchMedia(LIGHT).matches ? "light" : "dark") : p)

const pickers = new Set<(p: ThemePick) => void>()

/** The theme painted now: dark or light, whatever was picked. */
export function useTheme(): Theme {
  const [theme, setCurrent] = useState<Theme>("light")
  useEffect(() => {
    setCurrent(read())
    const mo = new MutationObserver(() => setCurrent(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    // While "system" is picked, follow the device when it changes (sunset, a schedule).
    const mq = matchMedia(LIGHT)
    const follow = () => { if (storedPick() === "system") paint(resolve("system")) }
    mq.addEventListener("change", follow)
    return () => { mo.disconnect(); mq.removeEventListener("change", follow) }
  }, [])
  return theme
}

/** What was picked: dark, light, or system. */
export function useThemePick(): ThemePick {
  const [pick, setPick] = useState<ThemePick>("light")
  useEffect(() => {
    setPick(storedPick())
    pickers.add(setPick)
    return () => void pickers.delete(setPick)
  }, [])
  return pick
}

export function setTheme(next: ThemePick) {
  paint(resolve(next))
  document.documentElement.dataset.themePick = next
  try {
    localStorage.setItem("vn-theme", next)
  } catch {
    /* private mode */
  }
  pickers.forEach((f) => f(next))
}

/** Runs in <head> before anything paints. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("vn-theme");document.documentElement.dataset.themePick=t==="dark"||t==="system"?t:"light";if(t==="dark"||(t==="system"&&!matchMedia("${LIGHT}").matches)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}`
