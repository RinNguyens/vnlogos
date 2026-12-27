// Who is signed in, as GET /api/me (worker/auth.js) says, asked once per page load and shared by every
// component that needs it. Signing in is a plain navigation to /auth/<provider>?back=<this page>;
// the Worker comes back with ?signin=ok (or fail, cancel, off), which takeSigninResult() reads once.
// GitHub with the "Star vnlogos" box ticked adds &star=1, and comes back with &star=ok (or fail).
import { useEffect, useSyncExternalStore } from "react"

export type Provider = "google" | "github"
/** What the person chose as their picture on /account/; null is their initials. */
export type AccountAvatar = { kind: "winkfold"; id: string } | { kind: "photo"; src: string } | null
export type Me = {
  user: { name: string; email: string; identities: { provider: Provider; email: string; login: string }[]; avatar?: AccountAvatar } | null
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

/** Where a provider's button goes: the Worker, then back to this very page. `star` only for GitHub, and only when ticked. */
export const signInHref = (p: Provider, star = false) =>
  `/auth/${p}?back=${encodeURIComponent(location.pathname + location.search + location.hash)}${star && p === "github" ? "&star=1" : ""}`

export async function signOut() {
  await fetch("/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => undefined)
  current = { user: null, providers: current?.providers ?? [] }
  tell()
}

/**
 * The ?signin= (and ?star=) the Worker came back with, once, taken out of the address so a reload
 * doesn't repeat it.
 */
export function takeSigninResult(): { signin: "ok" | "fail" | "cancel" | "off" | null; star: "ok" | "fail" | null } {
  const u = new URL(location.href)
  const v = u.searchParams.get("signin")
  const s = u.searchParams.get("star")
  if (!v) return { signin: null, star: null }
  u.searchParams.delete("signin")
  u.searchParams.delete("star")
  history.replaceState(history.state, "", u.pathname + u.search + u.hash)
  return {
    signin: v === "ok" || v === "fail" || v === "cancel" || v === "off" ? v : null,
    star: s === "ok" || s === "fail" ? s : null,
  }
}

export const initials = (name: string, email: string) => {
  const words = (name || email.split("@")[0] || "?").trim().split(/\s+/)
  return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)).toUpperCase()
}

// ---------- The account's picture (worker/account.js) ----------

async function putAvatar(type: string, body: BodyInit) {
  const res = await fetch("/api/account/avatar", { method: "PUT", credentials: "same-origin", headers: { "content-type": type }, body })
  const data = (await res.json().catch(() => ({}))) as { avatar?: AccountAvatar; error?: string }
  if (!res.ok) throw new Error(String(data.error || res.status))
  if (current?.user) current = { ...current, user: { ...current.user, avatar: data.avatar ?? null } }
  tell()
}
/** One of Winkfold's avatars by its id ("doodles/winking"), or "" for the initials. */
export const pickAvatar = (id: string) => putAvatar("application/json", JSON.stringify({ winkfold: id }))
/** A photo from the device. Throws "image" when the browser cannot read the file as a picture. */
export const uploadPhoto = async (file: File) => putAvatar("image/jpeg", await squareJpeg(file))

/** The middle square of a picture as a 384 × 384 JPEG, on white. Drawn afresh, so the place and camera a phone writes in the file stay behind. */
async function squareJpeg(file: File) {
  const img = await createImageBitmap(file).catch(() => { throw new Error("image") })
  const side = Math.min(img.width, img.height)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 384
  const c = canvas.getContext("2d")
  if (!c) throw new Error("image")
  c.fillStyle = "#fff"
  c.fillRect(0, 0, 384, 384)
  c.imageSmoothingQuality = "high"
  c.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 384, 384)
  img.close()
  return new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("image"))), "image/jpeg", 0.88))
}

// ---------- What the account owns (worker/account.js) ----------

export type LibraryPack = { id: string; name: string; version: string; tier: string; code: string }
export type AccountOrder = {
  code: string; kind: "sponsor" | "commission" | "heritage"; amount: number; paid: number; status: "pending" | "paid"
  created: string; paidAt: string | null; link: string; items?: { tier: string; edition: string | null; name: string | null }[]
}
export type Library = { all: string | null; packs: LibraryPack[]; orders: AccountOrder[]; unclaimed: number }

let library: Library | null = null
let libraryFor = ""
const libraryListeners = new Set<() => void>()
const tellLibrary = () => libraryListeners.forEach((f) => f())
const subscribeLibrary = (f: () => void) => { libraryListeners.add(f); return () => void libraryListeners.delete(f) }

export async function refreshLibrary() {
  try {
    const res = await fetch("/api/account/library", { cache: "no-store", credentials: "same-origin" })
    library = res.ok ? ((await res.json()) as Library) : null
  } catch {
    library = null
  }
  tellLibrary()
  return library
}

/** The library of whoever is signed in, null while unknown or signed out. Asked once per sign-in. */
export function useLibrary(): Library | null {
  const me = useMe()
  const who = me?.user ? `${me.user.email}|${me.user.name}` : ""
  useEffect(() => {
    if (!who) { if (library) { library = null; libraryFor = ""; tellLibrary() } return }
    if (who !== libraryFor) { libraryFor = who; void refreshLibrary() }
  }, [who])
  const lib = useSyncExternalStore(subscribeLibrary, () => library, () => null)
  return who ? lib : null
}

/** Whether the signed-in account already has this province (bought alone, or with every province). */
export const owns = (lib: Library | null, edition: string) => Boolean(lib && (lib.all || lib.packs.some((p) => p.id === edition)))

async function post(path: string, body: unknown) {
  const res = await fetch(path, { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(String(data.error || res.status))
  await refreshLibrary()
  return data as { claimed: number }
}
/** Keeps one order in the account, by its link's code and token. */
export const claimOrder = (code: string, token: string) => post("/api/account/claim", { code, token })
/** Keeps every paid order made with the account's verified email. */
export const claimByEmail = () => post("/api/account/claim", { email: true })

/** A pack's zip from the account's library: the session is the key, no order link needed. */
export const libraryZip = (edition: string) => `/api/heritage/zip?e=${encodeURIComponent(edition)}`

/** Deletes the account (its orders stay, in no account) and signs this browser out. */
export async function deleteAccount() {
  const res = await fetch("/api/account", { method: "DELETE", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ confirm: true }) })
  if (!res.ok) throw new Error(String(res.status))
  await refreshMe()
}
