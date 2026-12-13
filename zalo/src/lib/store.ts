// What was typed, kept on this phone so the card is still there next time, as the website keeps it
// in localStorage. Zalo Mini Apps don't get localStorage, so it is Zalo's native storage
// (nativeStorage, on the device); in a desktop browser (zmp start) localStorage stands in.
// Nothing is sent anywhere.
import { nativeStorage } from "zmp-sdk"

function read(key: string): string | null {
  try { const v = nativeStorage.getItem(key); if (v) return v } catch { /* not in Zalo */ }
  try { return localStorage.getItem(key) } catch { return null }
}

export function load<T extends object>(key: string, fallback: T): T {
  try {
    const raw = read(key)
    const saved = raw ? JSON.parse(raw) : null
    if (saved && typeof saved === "object") return { ...fallback, ...saved }
  } catch { /* old or broken data */ }
  return fallback
}

export function save(key: string, value: object) {
  const raw = JSON.stringify(value)
  try { nativeStorage.setItem(key, raw) } catch { /* not in Zalo */ }
  try { localStorage.setItem(key, raw) } catch { /* not kept, still works */ }
}
