// SoDep: a phone number grouped the Vietnamese way (4-3-3) that finds the lucky runs in it, repeats like 888, pairs like 6868, the thần tài 3979, rising runs like 4567, and gilds them one after another.
// From vnlogos Studio (https://vnlogos.com/studio/so-dep/). MIT.
import type { CSSProperties } from "react"

export type LuckyRun = {
  /** Index of the first digit of the run, counting digits only. */
  start: number
  /** Index just past the last digit. */
  end: number
  kind: "lap" | "tien" | "cap" | "than-tai" | "taxi"
  /** What a seller of sim số đẹp would call it. */
  label: string
  digits: string
}

const REPEAT = ["Tam hoa", "Tứ quý", "Ngũ quý", "Lục quý"]
// Alternating pairs have names when the two digits mean something together.
function pairName(a: string, b: string): [LuckyRun["kind"], string] {
  const p = [a, b].sort().join("")
  if (p === "68") return ["cap", a === "6" ? "Lộc phát" : "Phát lộc"]
  if (p === "39" || p === "79") return ["than-tai", "Thần tài"]
  if (p === "38" || p === "78") return ["cap", "Ông địa"]
  return ["cap", "Cặp lặp"]
}

/** The lucky runs in a phone number, left to right. Only digits count; runs that sit wholly inside the network prefix (the first three digits) are left out. */
export function soDep(phone: string): LuckyRun[] {
  const d = phone.replace(/\D/g, "")
  const runs: LuckyRun[] = []
  const add = (start: number, end: number, kind: LuckyRun["kind"], label: string) => { if (end > 3) runs.push({ start, end, kind, label, digits: d.slice(start, end) }) }
  // The same digit three or more times: 888, 6666.
  for (let i = 0, j = 1; i < d.length; i = j, j = i + 1) {
    while (j < d.length && d[j] === d[i]) j++
    if (j - i >= 3) add(i, j, "lap", REPEAT[Math.min(j - i, 6) - 3])
  }
  // Each digit one more than the last: 456, 6789.
  for (let i = 0, j = 1; i < d.length; i = j, j = i + 1) {
    while (j < d.length && Number(d[j]) === Number(d[j - 1]) + 1) j++
    if (j - i >= 3) add(i, j, "tien", j - i >= 4 ? "Sảnh tiến" : "Số tiến")
  }
  // Two digits taking turns: 6868, 797979.
  for (let i = 0; i + 3 < d.length; i++) {
    if (d[i] === d[i + 1] || d[i + 2] !== d[i] || d[i + 3] !== d[i + 1]) continue
    let j = i + 4
    while (j < d.length && d[j] === d[j - 2]) j++
    add(i, j, ...pairName(d[i], d[i + 1]))
    i = j - 2
  }
  for (let i = d.indexOf("3979"); i >= 0; i = d.indexOf("3979", i + 1)) add(i, i + 4, "than-tai", "Thần tài")
  // Three digits said twice, as taxi firms like their numbers: 123 123.
  for (let i = 0; i + 6 <= d.length; i++) {
    const a = d.slice(i, i + 3)
    if (a === d.slice(i + 3, i + 6) && !/^(\d)\1\1$/.test(a)) add(i, i + 6, "taxi", "Số taxi")
  }
  // A run inside a longer one says nothing new: the 123 in 123 123.
  return runs.filter((r) => !runs.some((o) => o !== r && o.start <= r.start && o.end >= r.end && o.end - o.start > r.end - r.start)).sort((a, b) => a.start - b.start || b.end - a.end)
}

/** Digits split into groups the way Vietnamese numbers are read: 4-3-3 for ten digits, 4-3-4 for eleven. */
export function groupPhone(digits: string) {
  const n = digits.length
  const sizes = n === 10 ? [4, 3, 3] : n === 11 ? [4, 3, 4] : n > 6 ? [n - 6, 3, 3] : [n]
  let at = 0
  return sizes.map((s) => { at += s; return { from: at - s, text: digits.slice(at - s, at) } })
}

const css = `
.vnl-so-dep-base { animation: vnl-so-dep-dim .5s ease var(--vnl-so-dep-d) both; }
.vnl-so-dep-gold { animation: vnl-so-dep-gild .55s cubic-bezier(.2, .9, .3, 1.35) var(--vnl-so-dep-d) both, vnl-so-dep-shine 4.5s ease-in-out calc(var(--vnl-so-dep-d) + .7s) infinite; }
.vnl-so-dep-bar { transform-origin: 0 50%; animation: vnl-so-dep-bar .4s ease-out calc(var(--vnl-so-dep-d) + .15s) both; }
.vnl-so-dep-tag { animation: vnl-so-dep-tag .45s ease-out calc(var(--vnl-so-dep-d) + .2s) both; }
@keyframes vnl-so-dep-dim { from { opacity: .55; } }
@keyframes vnl-so-dep-gild { from { opacity: 0; transform: translateY(.08em) scale(1.12); } }
/* A glint runs across the gold now and then, never constantly. */
@keyframes vnl-so-dep-shine { 0% { background-position: 100% 0; } 35%, 100% { background-position: 0 0; } }
@keyframes vnl-so-dep-bar { from { transform: scaleX(0); } }
@keyframes vnl-so-dep-tag { from { opacity: 0; transform: translateY(-.4em); } }
@media (prefers-reduced-motion: reduce) { .vnl-so-dep-base, .vnl-so-dep-gold, .vnl-so-dep-bar, .vnl-so-dep-tag { animation: none; } }
`

export type SoDepProps = {
  /** The phone number, in any spacing. Use a made-up one. */
  number: string
  /** The gold the lucky runs turn. */
  gold?: string
  /** Font size of the number, in px. */
  size?: number
  /** Show the names of the runs under the number. */
  labels?: boolean
  className?: string
  style?: CSSProperties
}

export function SoDep({ number, gold = "#e8b64c", size = 44, labels = true, className, style }: SoDepProps) {
  const digits = number.replace(/\D/g, "")
  const runs = soDep(number)
  // Each digit is gilded with the first run it belongs to; runs light up one after another.
  const first = Array.from(digits, (_, i) => runs.findIndex((r) => i >= r.start && i < r.end))
  const at = (r: number, i: number) => ({ "--vnl-so-dep-d": `${(0.35 + r * 0.55 + (i - runs[r].start) * 0.07).toFixed(2)}s` }) as CSSProperties
  const deep = `color-mix(in srgb, ${gold} 62%, #4a2c00)`
  const leaf: CSSProperties = { background: `linear-gradient(100deg, ${deep} 0%, ${gold} 30%, #fff7d6 45%, ${gold} 60%, ${deep} 100%) 0 0 / 300% 100%`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 .12em color-mix(in srgb, ${gold} 45%, transparent))` }
  const said = `${groupPhone(digits).map((g) => g.text).join(" ")}. ${runs.map((r) => `${r.digits}: ${r.label.toLowerCase()}`).join(". ")}`
  return (
    <span className={className} role="img" aria-label={said} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: size * 0.24, ...style }}>
      <style href="vnl-so-dep" precedence="default">{css}</style>
      <span key={`n-${digits}`} style={{ display: "flex", gap: "0.32em", fontSize: size, fontWeight: 700, lineHeight: 1.1, letterSpacing: ".03em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        {groupPhone(digits).map((g) => (
          <span key={g.from} style={{ display: "flex" }}>
            {[...g.text].map((ch, k) => {
              const i = g.from + k, r = first[i]
              if (r < 0) return <span key={i} style={{ opacity: 0.55 }}>{ch}</span>
              const d = at(r, i), last = i + 1 === runs[r].end || k === g.text.length - 1
              return (
                <span key={i} style={{ position: "relative" }}>
                  <span className="vnl-so-dep-base" style={{ ...d, opacity: 0 }}>{ch}</span>
                  <span className="vnl-so-dep-gold" style={{ ...d, ...leaf, position: "absolute", left: 0, top: 0 }}>{ch}</span>
                  {/* An underline joins the digits of a run, stopping short at its end so two runs side by side stay apart. */}
                  <span className="vnl-so-dep-bar" style={{ ...d, position: "absolute", left: 0, right: last ? "0.1em" : "-0.02em", bottom: "-0.06em", height: "0.06em", borderRadius: 9, background: gold }} />
                </span>
              )
            })}
          </span>
        ))}
      </span>
      {labels && runs.length > 0 && (
        <span key={`t-${digits}`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: Math.max(4, size * 0.14), fontSize: Math.max(11, size * 0.28) }}>
          {runs.map((r, n) => (
            <span key={`${r.start}-${r.kind}`} className="vnl-so-dep-tag" style={{ ...at(n, r.start), display: "inline-flex", gap: ".45em", alignItems: "baseline", padding: ".22em .7em", borderRadius: 99, border: `1px solid color-mix(in srgb, ${gold} 55%, transparent)`, color: gold, whiteSpace: "nowrap" }}>
              <b style={{ fontVariantNumeric: "tabular-nums", letterSpacing: ".04em" }}>{r.digits}</b><span style={{ opacity: 0.85 }}>{r.label}</span>
            </span>
          ))}
        </span>
      )}
    </span>
  )
}
