// The hello on the home page: the first time someone opens it, a dialog where the site's own drum asks,
// in good humour, for a GitHub star or a sponsor (./welcome-dialog.tsx, its own chunk). Only on the
// home page: Google marks down pages found through search that open under a dialog on a phone.
// The vn-welcome key in local storage remembers the answer (see /privacy/#storage): closing it keeps
// it away for REST days, going to GitHub or the sponsor page keeps it away for good.
import { Suspense, lazy, useEffect, useState } from "react"
import { giftUp } from "@/lib/gifts"

const WelcomeDialog = lazy(() => import("./welcome-dialog"))
const KEY = "vn-welcome"
const REST = 30

function due() {
  try {
    const v = localStorage.getItem(KEY)
    if (v === "done") return false
    return !v || !(Date.now() - Date.parse(v) < REST * 864e5)
  } catch {
    return false // no storage, no way to remember the answer: don't ask
  }
}

/** `done`: they went to GitHub or the sponsor page, so there is nothing left to ask. */
function remember(done: boolean) {
  try {
    if (done) localStorage.setItem(KEY, "done")
    else if (localStorage.getItem(KEY) !== "done") localStorage.setItem(KEY, new Date().toISOString().slice(0, 10))
  } catch { /* storage blocked */ }
}

export function Welcome() {
  const [open, setOpen] = useState(false)
  // Mounted from the opening on, so closing keeps the dialog's own closing animation.
  const [used, setUsed] = useState(false)
  useEffect(() => {
    // A link to a part of the page (/#pricing) goes there undisturbed.
    if (location.hash || !due()) return
    let on = true
    const id = setTimeout(async () => {
      // A gift for sponsors opens on its own that day (components/gift/): one at a time.
      if (await giftUp() || !on) return
      setUsed(true)
      setOpen(true)
    }, 350)
    return () => { on = false; clearTimeout(id) }
  }, [])
  if (!used) return null
  return (
    <Suspense fallback={null}>
      <WelcomeDialog open={open} onClose={() => { remember(false); setOpen(false) }} onDone={() => remember(true)} />
    </Suspense>
  )
}
