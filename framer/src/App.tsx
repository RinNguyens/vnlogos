import { framer, useIsAllowedTo } from "@framer/plugin"
import { useDeferredValue, useEffect, useMemo, useState } from "react"
import { KINDS, fileUrl, loadCatalog, search, type Item, type Kind } from "./catalog"
import { insert } from "./insert"
import "./App.css"

framer.showUI({
  position: "top right",
  width: 340,
  height: 560,
  minWidth: 280,
  minHeight: 360,
  resizable: true,
})

const SHOWN = 300
const SIZES = [64, 128, 256, 512]

type Load = { state: "loading" } | { state: "ready"; items: Item[] } | { state: "error"; message: string }

export function App() {
  const [load, setLoad] = useState<Load>({ state: "loading" })
  const [query, setQuery] = useState("")
  const [kind, setKind] = useState<Kind | "all">("all")
  const [size, setSize] = useState(128)
  const [busy, setBusy] = useState<string | null>(null)
  const canInsert = useIsAllowedTo("addSVG", "addImage")
  const q = useDeferredValue(query)

  useEffect(() => {
    const ctrl = new AbortController()
    loadCatalog(ctrl.signal)
      .then((items) => setLoad({ state: "ready", items }))
      .catch((e: unknown) => {
        if (!ctrl.signal.aborted) setLoad({ state: "error", message: e instanceof Error ? e.message : String(e) })
      })
    return () => ctrl.abort()
  }, [])

  const found = useMemo(() => (load.state === "ready" ? search(load.items, q, kind) : []), [load, q, kind])

  const add = async (item: Item) => {
    if (!canInsert) {
      framer.notify("You need edit access to this project to add logos.", { variant: "warning" })
      return
    }
    setBusy(item.key)
    try {
      await insert(item, size)
      framer.notify(`${item.name} added`, { variant: "success", durationMs: 1500 })
    } catch (e) {
      framer.notify(`${item.name}: ${e instanceof Error ? e.message : String(e)}`, { variant: "error" })
    } finally {
      setBusy(null)
    }
  }

  const copyColor = async (item: Item) => {
    if (!item.color) return
    try {
      await navigator.clipboard.writeText(item.color)
      framer.notify(`Copied ${item.color}`, { durationMs: 1500 })
    } catch {
      framer.notify(`${item.name}: ${item.color}`)
    }
  }

  return (
    <div className="app">
      <header>
        <input
          type="search"
          placeholder="Search: vietcombank, phở, grab, react…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          autoComplete="off"
          spellCheck={false}
        />
        <div className="chips" role="group" aria-label="Kind">
          {KINDS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={k === kind} title={k === "line" ? "Line icons of places and culture" : undefined} onClick={() => setKind(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className="row">
          <span>{load.state === "ready" ? `${found.length} results` : load.state === "loading" ? "Loading…" : ""}</span>
          <label>
            Size{" "}
            <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
              {SIZES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="grid">
        {load.state === "loading" && <p className="note">Loading the list from vnlogos.com…</p>}
        {load.state === "error" && <p className="note">Could not load the list from vnlogos.com ({load.message}).</p>}
        {load.state === "ready" && found.length === 0 && (
          <p className="note">
            Nothing for “{query.trim()}” yet. <a href="https://vnlogos.com/request/" target="_blank" rel="noreferrer">Request it</a>
          </p>
        )}
        {found.slice(0, SHOWN).map((it) => (
          <div key={it.key} className="item" aria-busy={busy === it.key}>
            <button type="button" className="pick" title={`Add ${it.name}`} onClick={() => add(it)} disabled={busy === it.key}>
              <span className={`pic${it.kind === "line" ? " line" : ""}${it.full ? " full" : ""}`}>
                <img loading="lazy" alt="" src={fileUrl(it.thumb)} draggable={false} />
              </span>
              <span className="name">{it.name}</span>
            </button>
            {it.color && (
              <button type="button" className="swatch" style={{ background: it.color }}
                title={`${it.color}: click to copy`} aria-label={`Brand colour ${it.color}, copy`} onClick={() => copyColor(it)} />
            )}
          </div>
        ))}
        {found.length > SHOWN && <p className="note">Showing {SHOWN} of {found.length}. Type more to narrow it down.</p>}
      </main>

      <footer>
        Bank, brand and tech logos are trademarks of their owners: use them to identify that bank or brand
        (<a href="https://vnlogos.com/legal/" target="_blank" rel="noreferrer">legal notice</a>). Dishes and line icons are MIT.
      </footer>
    </div>
  )
}
