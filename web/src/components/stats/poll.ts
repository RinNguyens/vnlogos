// What the private pages under /stats/ share to stay live: asking again every few seconds while the tab
// is in view, and saying how long ago something happened.
import { useCallback, useEffect, useRef, useState } from "react"

const RETRY = 10_000
export const LIVE = 5_000

/** Runs `job` now, then `every` ms after it finishes, while the page is visible. A job answers whether
 *  it worked; one that did not is tried again within ten seconds. Returns the way to stop. */
export function poll(job: () => Promise<boolean>, every: number) {
  let timer = 0, busy = false, stopped = false, due = 0
  const next = () => {
    clearTimeout(timer)
    if (!stopped && !busy && !document.hidden) timer = window.setTimeout(run, Math.max(0, due - Date.now()))
  }
  const run = async () => {
    busy = true
    const ok = await job()
    busy = false
    due = Date.now() + (ok ? every : Math.min(every, RETRY))
    next()
  }
  document.addEventListener("visibilitychange", next)
  next()
  return () => { stopped = true; clearTimeout(timer); document.removeEventListener("visibilitychange", next) }
}

/** The time, every second, for "12 giây trước". 0 until the page runs in the browser. */
export function useNow() {
  const [now, setNow] = useState(0)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}
export function ago(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000))
  return s < 3 ? "vừa xong" : s < 60 ? `${s} giây trước` : s < 3600 ? `${Math.floor(s / 60)} phút trước` : `${Math.floor(s / 3600)} giờ trước`
}

/** GET a private JSON address. A session that ran out goes back to the sign-in page. */
export async function ask<T>(url: string): Promise<T> {
  const r = await fetch(url, { credentials: "same-origin", signal: AbortSignal.timeout(20_000) })
  if (r.status === 401) location.assign("/stats/login/")
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`)
  return j as T
}

/** A list kept up to date from an address that takes ?since=<stamp> and answers { same: true } when
 *  nothing changed. Asked every five seconds; once a minute the whole list comes again, for the small
 *  changes a stamp does not cover. */
export function useFresh<T extends { stamp: string }>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState("")
  const [got, setGot] = useState(0)
  const [loading, setLoading] = useState(false)
  // `turn` drops an answer that a later question has overtaken.
  const at = useRef({ stamp: "", full: 0, turn: 0 })
  const load = useCallback(async (whole: boolean) => {
    const me = at.current, turn = ++me.turn
    const since = !whole && me.stamp && Date.now() - me.full < 60_000 ? `?since=${encodeURIComponent(me.stamp)}` : ""
    try {
      const r = await ask<T | { same: true }>(url + since)
      if (turn !== me.turn) return true
      if (!("same" in r)) { me.stamp = r.stamp; me.full = Date.now(); setData(r) }
      setGot(Date.now())
      setError("")
      return true
    } catch (e) {
      if (turn === me.turn) setError((e as Error).message)
      return false
    }
  }, [url])
  useEffect(() => poll(() => load(false), LIVE), [load])
  const reload = useCallback(async () => { setLoading(true); await load(true); setLoading(false) }, [load])
  return { data, error, got, loading, reload }
}
