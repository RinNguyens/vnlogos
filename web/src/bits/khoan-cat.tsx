// KhoanCat: the wall every Vietnamese city has. Stencilled ads with a phone number ("KHOAN CẮT BÊ TÔNG", "HÚT BỂ PHỐT") sprayed at odd angles on a stained wall, and a new one gets sprayed on every few seconds.
// From vnlogos Studio (https://vnlogos.com/studio/khoan-cat/). MIT.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"

function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const TEXTS = ["KHOAN CẮT BÊ TÔNG", "HÚT BỂ PHỐT", "THÔNG TẮC CỐNG", "KHOAN GIẾNG", "SỬA KHÓA TẠI NHÀ", "ĐỤC PHÁ, CHỐNG THẤM"]
const PHONES = ["0900 000 000", "0900 000 111", "0900 000 999"]
const INKS = ["#1b1b1b", "#1d3f8f", "#9c241c", "#1b1b1b"]

const css = `
.vnl-khoancat-ad { position: absolute; white-space: nowrap; transform-origin: 0 0; font: 800 16px/1.04 "Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif; letter-spacing: .05em; text-transform: uppercase; }
/* Thin gaps cut through the letters, like the bridges that hold a stencil together. */
.vnl-khoancat-ad span { display: block; color: transparent; background: repeating-linear-gradient(90deg, var(--vnl-khoancat-ink) 0 .46em, transparent .46em .54em); -webkit-background-clip: text; background-clip: text; }
.vnl-khoancat-ad[data-new] { animation: vnl-khoancat-spray .9s ease-out both; }
@keyframes vnl-khoancat-spray { from { clip-path: inset(-20% 100% -20% 0); } to { clip-path: inset(-20% -10% -20% 0); } }
@media (prefers-reduced-motion: reduce) { .vnl-khoancat-ad[data-new] { animation: none; } }
`

type Ad = { id: number; text: string; phone: string; x: number; y: number; rot: number; size: number; ink: string; fade: number; fresh?: boolean }
const pick = (rand: () => number, list: string[]) => list[Math.floor(rand() * list.length)] ?? ""
const spray = (rand: () => number, id: number, texts: string[], phones: string[], inks: string[]): Ad => ({
  id, text: pick(rand, texts), phone: pick(rand, phones), ink: pick(rand, inks),
  x: -4 + rand() * 78, y: 2 + rand() * 78, rot: (rand() - 0.5) * 28, size: 0.7 + rand() * 0.75, fade: 0.4 + rand() * 0.5,
})

export type KhoanCatProps = {
  /** What the ads say. */
  texts?: string[]
  /** The numbers under them. Keep them fake. */
  phones?: string[]
  /** How many ads are on the wall to begin with. */
  count?: number
  /** Milliseconds between new ads. 0 leaves the wall alone. */
  interval?: number
  /** Letter height of a middling ad, in px. */
  size?: number
  /** Colour of the wall. */
  wall?: string
  /** Spray colours. */
  inks?: string[]
  /** A different seed sprays the wall differently. */
  seed?: number
  /** Content shown in front of the wall. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function KhoanCat({ texts = TEXTS, phones = PHONES, count = 9, interval = 2600, size = 17, wall = "#d8cda4", inks = INKS, seed = 4, children, className, style }: KhoanCatProps) {
  const id = `vnl-khoancat-${useId().replace(/[^a-z0-9]/gi, "")}`
  const root = useRef<HTMLDivElement>(null)
  const key = [texts.join("|"), phones.join("|"), inks.join("|")].join("~")
  const base = useMemo(() => {
    const [t, p, i] = key.split("~").map((s) => s.split("|")), rand = rng(seed)
    // Now and then someone rolls a patch of paint over the old ads, never quite the colour of the wall.
    const patches = Array.from({ length: 3 }, () => ({ x: rand() * 70, y: rand() * 70, w: 18 + rand() * 22, h: 12 + rand() * 16, light: rand() < 0.5 }))
    return { ads: Array.from({ length: count }, (_, n) => spray(rand, n, t, p, i)), patches }
  }, [key, seed, count])
  const [extra, setExtra] = useState<Ad[]>([])

  useEffect(() => {
    const el = root.current
    setExtra([])
    if (!el || interval <= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const [t, p, i] = key.split("~").map((s) => s.split("|")), rand = rng(seed + 101)
    let n = 1000, seen = true
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    io.observe(el)
    // The newest few stay; older ones go, as if painted over, so the wall never fills up.
    const timer = setInterval(() => { if (seen) setExtra((old) => [...old, { ...spray(rand, n++, t, p, i), fade: 0.95, fresh: true }].slice(-6)) }, interval)
    return () => { clearInterval(timer); io.disconnect() }
  }, [key, seed, interval])

  return (
    <div ref={root} className={className} style={{ position: "relative", overflow: "hidden", background: `linear-gradient(to top, rgb(70 58 34 / .42), rgb(70 58 34 / 0) 34%), ${wall}`, ...style }}>
      <style href="vnl-khoancat" precedence="default">{css}</style>
      <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, mixBlendMode: "multiply" }}>
        <filter id={`${id}s`} x="0" y="0" width="100%" height="100%">
          {/* Long, streaky noise for the damp that runs down a lime-washed wall. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.004" numOctaves="3" seed={seed} />
          <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .24  0 0 0 0 .14  0 0 0 -1.7 .95" />
        </filter>
        <filter id={id} x="-5%" y="-20%" width="110%" height="140%">
          {/* Fine noise frays the edges of the spray; coarse noise wears patches out of it. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" seed={seed + 3} result="fine" />
          <feDisplacementMap in="SourceGraphic" in2="fine" scale="2.2" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed={seed + 5} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.6" />
          <feComposite in="rough" operator="in" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}s)`} />
      </svg>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        {base.patches.map((p, n) => <div key={n} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, background: `color-mix(in srgb, ${wall} 82%, ${p.light ? "#fff" : "#8c8a80"})`, opacity: 0.55 }} />)}
        {[...base.ads, ...extra].map((a) => (
          <div key={a.id} className="vnl-khoancat-ad" data-new={a.fresh || undefined}
            style={{ left: `${a.x}%`, top: `${a.y}%`, fontSize: size * a.size, opacity: a.fade, transform: `rotate(${a.rot.toFixed(1)}deg)`, filter: `url(#${id})`, "--vnl-khoancat-ink": a.ink } as CSSProperties}>
            <span>{a.text}</span>
            <span style={{ fontSize: "1.3em" }}>ĐT: {a.phone}</span>
          </div>
        ))}
      </div>
      {children !== undefined && <div style={{ position: "relative" }}>{children}</div>}
    </div>
  )
}
