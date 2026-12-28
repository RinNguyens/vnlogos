// Which logo's dialog is open. Kept outside React so a tile on any page and the ⌘K palette open
// the one dialog, which is mounted once beside the palette (components/site/palette.tsx) and loaded
// on its first use (./logo-modal.tsx).
import { useSyncExternalStore } from "react"
import type { Entry } from "@/components/site/logo-card"

/** The logo, a line saying what it is (its group), and the element focus goes back to on close. */
export type Opened = { entry: Entry; note?: string; from?: HTMLElement | null }
/** The kinds the dialog draws; a line icon opens its own page instead. */
export type ModalEntry = Extract<Entry, { kind: "brand" | "bank" | "tech" | "dish" | "flag" }>

let now: Opened | null = null
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())
const sub = (f: () => void) => { subs.add(f); return () => subs.delete(f) }

export const logoKey = (entry: Entry) => `${entry.kind}:${entry.e.id}`
export const hasModal = (entry: Entry): entry is ModalEntry => entry.kind !== "line"

export function openLogo(entry: ModalEntry, o: Omit<Opened, "entry"> = {}) { now = { entry, ...o }; emit() }
export function closeLogo() { if (now) { now = null; emit() } }
/** The dialog open right now, read outside React. */
export const openedLogo = () => now

export const useOpened = () => useSyncExternalStore(sub, () => now, () => null)
/** The key of the logo on show, or "": a grid marks its tile with it. */
export const useOpenKey = () => useSyncExternalStore(sub, () => (now ? logoKey(now.entry) : ""), () => "")

/** The dialog's chunk; a tile asks for it when the pointer comes near, so the click finds it ready. */
export const loadModal = () => import("./logo-modal")
