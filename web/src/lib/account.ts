// Who is signed in, as GET /api/me (worker/auth.js) says, asked once per page load and shared by every
// component that needs it. Signing in is a plain navigation to /auth/<provider>?back=<this page>;
// the Worker comes back with ?signin=ok (or fail, cancel, off), which takeSigninResult() reads once.
import { useSyncExternalStore } from "react"

export type Provider = "google" | "github"
export type Me = {
  user: { name: string; email: string; identities: { provider: Provider; email: string; login: string }[] } | null
  providers: Provider[]
}

const NOBODY: Me = { user: null, providers: [] }
let current: Me | null = null
let asked = false
const listeners = new Set<() => void>()
const tell = () => listeners.forEach((f) => f())

export async function refreshMe() {
  try {
    const res = await fetch("/api/me", { cache: "no-store", credentials: "same-origin" })
    current = res.ok ? ((await res.json()) as Me) : NOBODY
  } catch {
    current = NOBODY
  }
  tell()
  return current
}

function subscribe(f: () => void) {
  listeners.add(f)
  if (!asked) { asked = true; void refreshMe() }
  return () => void listeners.delete(f)
}

/** Null until /api/me answers (and on the server): show nothing for the account until then. */
export const useMe = () => useSyncExternalStore(subscribe, () => current, () => null)

/** Where a provider's button goes: the Worker, then back to this very page. */
export const signInHref = (p: Provider) => `/auth/${p}?back=${encodeURIComponent(location.pathname + location.search + location.hash)}`

export async function signOut() {
  await fetch("/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => undefined)
  current = { user: null, providers: current?.providers ?? [] }
  tell()
}

/** The ?signin= the Worker came back with, once, taken out of the address so a reload doesn't repeat it. */
export function takeSigninResult(): "ok" | "fail" | "cancel" | "off" | null {
  const u = new URL(location.href)
  const v = u.searchParams.get("signin")
  if (!v) return null
  u.searchParams.delete("signin")
  history.replaceState(history.state, "", u.pathname + u.search + u.hash)
  return v === "ok" || v === "fail" || v === "cancel" || v === "off" ? v : null
}

export const initials = (name: string, email: string) => {
  const words = (name || email.split("@")[0] || "?").trim().split(/\s+/)
  return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)).toUpperCase()
}
