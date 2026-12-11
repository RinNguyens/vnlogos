// What's inside: brand logos and line icons rebuilt from a grid of tiny dots. Two layers share the
// grid: a faint tile of dots in the brand colour, and the logo's own dots, which fly to the next
// logo along a Hilbert curve so neighbours stay neighbours and the morph reads as a flow.
// The server renders a fixed list for the first paint; the client picks 5 brands and 5 line
// icons at random on every visit.
import { useEffect, useRef, useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { Sec, SecHead } from "@/components/home/section"
import { SiteLink } from "@/components/site/site-link"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { brandById, brands, catName, shortProvince } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { useLang, useT } from "@/lib/i18n"

type DotItem = { kind: "brand" | "line"; id: string; name: string }
const brandItem = (id: string): DotItem | null => { const b = brandById.get(id); return b ? { kind: "brand", id, name: b.name } : null }
const lineItem = (id: string): DotItem | null => { const l = lineById.get(id); return l ? { kind: "line", id, name: l.name } : null }
const FIRST: DotItem[] = ([
  ["brand", "highlands"], ["line", "chua-mot-cot"], ["brand", "shopee"], ["line", "den-long-hoi-an"], ["brand", "grab"],
  ["line", "ngo-mon-hue"], ["brand", "vietnam-airlines"], ["line", "cho-ben-thanh"], ["brand", "be"], ["line", "trong-dong-ngoc-lu"],
] as const).map(([k, id]) => (k === "brand" ? brandItem(id) : lineItem(id))).filter((x): x is DotItem => !!x)

const shuffle = <T,>(a: T[]) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]] } return a }
const pad2 = (n: number) => String(n).padStart(2, "0")

// ---- The engine: a canvas over the whole stage, the logo drawn inside the art box.
type RGB = number[]
type Dot = { i: number; r: number; c: RGB; h: number }
type Frame = { tile: RGB; alpha: number; dots: Dot[] }
type Engine = { pick: (k: number) => void; release: () => void; destroy: () => void }

function dotShow(root: HTMLElement, cv: HTMLCanvasElement, art: HTMLElement, items: DotItem[], calm: boolean, onLabel: (k: number) => void, onBad: (k: number) => boolean): Engine | null {
  const ctx = cv.getContext("2d")
  if (!ctx || !items.length) return null
  let dead = false
  const offs: (() => void)[] = []

  const G = 46, S = 8, N = G * S, DUST = 110, DWELL = 3400, DUR = 1500
  const INK: RGB = [246, 238, 223], GOLD: RGB = [231, 177, 76]
  const cells: [number, number][] = []
  for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
    const u = (gx + 0.5) / G, v = (gy + 0.5) / G, rr = 0.2
    const dx = Math.max(rr - u, 0, u - 1 + rr), dy = Math.max(rr - v, 0, v - 1 + rr)
    if (dx * dx + dy * dy <= rr * rr) cells.push([gx, gy])
  }
  const C = cells.length

  // Hilbert index of a point on a 64×64 grid.
  const hil = (x: number, y: number) => {
    let d = 0
    for (let s = 32; s > 0; s >>= 1) {
      const rx = (x & s) > 0 ? 1 : 0, ry = (y & s) > 0 ? 1 : 0
      d += s * s * ((3 * rx) ^ ry)
      if (!ry) { if (rx) { x = s - 1 - x; y = s - 1 - y } [x, y] = [y, x] }
    }
    return d
  }

  // Sample a logo into { tile: colour per cell, dots: the logo's own dots }.
  const off = document.createElement("canvas")
  off.width = off.height = N
  const octx = off.getContext("2d", { willReadFrequently: true })!
  const lum = (c: RGB) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255
  const lift = (c: RGB) => { const l = lum(c); if (l >= 0.16) return c; const k = 0.1 + (0.16 - l) * 1.4; return c.map((x) => Math.round(x + (255 - x) * k)) }
  function sample(img: HTMLImageElement): Frame | null {
    octx.clearRect(0, 0, N, N)
    octx.drawImage(img, 0, 0, N, N)
    const d = octx.getImageData(0, 0, N, N).data
    const px = (x: number, y: number): RGB => { const i = (y * N + x) * 4; return [d[i], d[i + 1], d[i + 2]] }
    const corners = [px(2, 2), px(N - 3, 2), px(2, N - 3), px(N - 3, N - 3)]
    const bg = [0, 1, 2].map((k) => corners.map((c) => c[k]).sort((a, b) => a - b)[1])
    // Corners that disagree mean a photo or a gradient: no flat tile to lift the logo off.
    if (Math.max(...corners.map((c) => Math.hypot(c[0] - bg[0], c[1] - bg[1], c[2] - bg[2]))) > 60) return null
    const dots: Dot[] = []
    cells.forEach(([gx, gy], i) => {
      let n = 0, r = 0, g = 0, b = 0
      for (let y = 1; y < S; y += 2) for (let x = 1; x < S; x += 2) {
        const p = px(gx * S + x, gy * S + y)
        if (Math.hypot(p[0] - bg[0], p[1] - bg[1], p[2] - bg[2]) > 70) { n++; r += p[0]; g += p[1]; b += p[2] }
      }
      const cov = n / 16
      if (cov > 0.3) dots.push({ i, r: 0.55 + 0.45 * cov, c: lift([r / n, g / n, b / n].map(Math.round)), h: hil((gx * 64) / G | 0, (gy * 64) / G | 0) })
    })
    // Too few dots is a speck; too many is a filled square with no shape in it.
    if (dots.length < C * 0.05 || dots.length > C * 0.6) return null
    dots.sort((a, b) => a.h - b.h)
    return { tile: lift(bg), alpha: 0.85, dots }
  }
  // A line icon: the stroke's coverage per cell becomes gold dots on a faint cream tile.
  function sampleLine(img: HTMLImageElement): Frame | null {
    octx.clearRect(0, 0, N, N)
    const m = N * 0.14
    octx.drawImage(img, m, m, N - 2 * m, N - 2 * m)
    const d = octx.getImageData(0, 0, N, N).data
    const dots: Dot[] = []
    cells.forEach(([gx, gy], i) => {
      let s = 0
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) s += d[((gy * S + y) * N + gx * S + x) * 4 + 3]
      const cov = s / (S * S * 255)
      if (cov > 0.16) dots.push({ i, r: 0.5 + 0.5 * Math.min(1, cov * 1.6), c: GOLD, h: hil((gx * 64) / G | 0, (gy * 64) / G | 0) })
    })
    if (dots.length < C * 0.03) return null
    dots.sort((a, b) => a.h - b.h)
    return { tile: INK, alpha: 0.2, dots }
  }
  // The SVG is drawn at full size, so its strokes stay sharp before they are sampled.
  const lineImg = (id: string) => fetch(`/logos/lines/${id}.svg`).then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((svg) => new Promise<HTMLImageElement>((res, rej) => {
    const url = URL.createObjectURL(new Blob([svg.replace(/ width="24" height="24"/, ` width="${N}" height="${N}"`).replace(/currentColor/g, "#000")], { type: "image/svg+xml" }))
    const img = new Image()
    img.onload = () => { URL.revokeObjectURL(url); res(img) }
    img.onerror = (e) => { URL.revokeObjectURL(url); rej(e) }
    img.src = url
  }))
  type Slot = Frame | Promise<unknown> | "bad" | null
  const frames: Slot[] = items.map(() => null)
  const read = (it: DotItem): Promise<Frame | null> => (it.kind === "line"
    ? lineImg(it.id).then(sampleLine)
    : new Promise<Frame | null>((res, rej) => {
      const img = new Image()
      img.onload = () => res(sample(img))
      img.onerror = rej
      img.src = `/logos/brands/${it.id}.png`
    })).catch(() => null)
  // A frame that can't be read or doesn't read well asks onBad for a replacement item.
  const load = (k: number): Promise<unknown> => {
    const have = frames[k]
    if (have instanceof Promise) return have
    if (have) return Promise.resolve(have)
    const p = read(items[k]).then((f): unknown => {
      if (dead) return null
      if (f) return (frames[k] = f)
      if (onBad(k)) { frames[k] = null; return load(k) }
      return (frames[k] = "bad")
    })
    frames[k] = p
    return p
  }
  const got = (k: number): Frame | null => { const f = frames[k]; return f && !(f instanceof Promise) && f !== "bad" ? f : null }

  // Layout.
  let W = 0, H = 0, box = { x: 0, y: 0, s: 0 }, pitch = 0
  const cellXY = (i: number) => [box.x + (cells[i][0] + 0.5) * pitch, box.y + (cells[i][1] + 0.5) * pitch]
  const rnd = Math.random
  const dust = Array.from({ length: DUST }, () => ({ x: 0, y: 0, ph: rnd() * 6.3, r: 0.5 + rnd() * 0.8, a: 0.1 + rnd() * 0.25 }))
  function layout() {
    const rb = root.getBoundingClientRect(), ab = art.getBoundingClientRect()
    W = rb.width; H = rb.height
    const dpr = Math.min(2, devicePixelRatio || 1)
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    box = { x: ab.left - rb.left, y: ab.top - rb.top, s: ab.width }
    pitch = box.s / G
    dust.forEach((p) => { p.x = rnd() * W; p.y = rnd() * H })
  }

  // Pools. Logo dots: one per cell at most; when the next logo has fewer dots, several
  // stack on one target (and split again later), so nothing pops in or out.
  type P = { x: number; y: number; r: number; c: RGB; fx: number; fy: number; fr: number; fc: RGB; t: number; tr: number; tc: RGB; dl: number; dup: boolean; sw: number; ph: number }
  const ps: P[] = Array.from({ length: C }, () => ({ x: 0, y: 0, r: 0, c: INK, fx: 0, fy: 0, fr: 0, fc: INK, t: -1, tr: 0, tc: INK, dl: 0, dup: false, sw: rnd() < 0.5 ? 1 : -1, ph: rnd() * 6.3 }))
  const tileFrom: RGB[] = cells.map(() => INK), tileTo: RGB[] = cells.map(() => INK)
  let tileA0 = 0, tileA1 = 0.18
  let cur = -1, t0 = -1e9, nextAt = Infinity, held = false, seen = false, pending = false, visible = false, raf = 0
  let ptr: [number, number] | null = null

  const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)
  const mix = (a: number, b: number, k: number) => a + (b - a) * k

  function to(k: number) {
    if (dead) return
    const f = got(k)
    if (!f) { nextAt = Infinity; load(k).then(() => { if (dead) return; if (got(k)) to(k); else if (items.length > 1) to((k + 1) % items.length) }); return }
    cur = k; onLabel(k)
    const now = performance.now()
    // Pair the dots in Hilbert order: the n-th dot by position goes to the n-th target.
    const key = (p: P) => hil(Math.max(0, Math.min(63, (((p.x - box.x) / box.s) * 64) | 0)), Math.max(0, Math.min(63, (((p.y - box.y) / box.s) * 64) | 0)))
    const order = ps.map((p) => [key(p), p] as const).sort((a, b) => a[0] - b[0]).map((e) => e[1])
    const n = f.dots.length
    let last = -1
    order.forEach((p, j) => {
      const tg = f.dots[Math.min(n - 1, Math.floor((j * n) / C))]
      Object.assign(p, { fx: p.x, fy: p.y, fr: p.r, fc: p.c, t: tg.i, tr: tg.r, tc: tg.c, dup: tg.i === last, dl: (j / C) * 420 })
      last = tg.i
    })
    cells.forEach((_, i) => { tileFrom[i] = tileTo[i]; tileTo[i] = f.tile })
    tileA0 = mix(tileA0, tileA1, ease(Math.min(1, Math.max(0, (now - t0) / DUR)))); tileA1 = f.alpha
    if (calm) t0 = -1e9; else if (!seen) { pending = true; t0 = Infinity } else t0 = now
    nextAt = now + DWELL + (calm ? 0 : DUR)
    load((k + 1) % items.length)
    kick()
  }
  const pick = (k: number) => { held = true; if (k !== cur) to(k) }
  const release = () => { held = false; nextAt = Math.max(nextAt, performance.now() + 1800) }

  function draw(now: number) {
    raf = 0
    if (!visible || dead) return
    if (pending) { pending = false; t0 = now; nextAt = now + DWELL + DUR }
    seen = true
    if (!held && !calm && now >= nextAt && items.length > 1) to((cur + 1) % items.length)
    const c = ctx!
    c.clearRect(0, 0, W, H)
    const kt = ease(Math.min(1, Math.max(0, (now - t0) / DUR)))
    // Dust.
    c.fillStyle = "rgb(246,238,223)"
    for (const p of dust) {
      c.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(now * 0.0012 + p.ph))
      c.beginPath(); c.arc(p.x + Math.sin(now * 0.00031 + p.ph) * 10, p.y + Math.cos(now * 0.00027 + p.ph * 1.7) * 8, p.r, 0, 6.2832); c.fill()
    }
    // Tile layer.
    const tr = pitch * 0.25
    c.globalAlpha = mix(tileA0, tileA1, kt)
    for (let i = 0; i < C; i++) {
      const a = tileFrom[i], b = tileTo[i]
      c.fillStyle = kt >= 1 ? `rgb(${b[0]},${b[1]},${b[2]})` : `rgb(${mix(a[0], b[0], kt) | 0},${mix(a[1], b[1], kt) | 0},${mix(a[2], b[2], kt) | 0})`
      const [x, y] = cellXY(i)
      c.beginPath(); c.arc(x, y, tr, 0, 6.2832); c.fill()
    }
    // Logo dots.
    c.globalAlpha = 1
    for (const p of ps) {
      if (p.t < 0) continue
      const k = Math.min(1, Math.max(0, (now - t0 - p.dl) / DUR)), e = ease(k)
      if (k >= 1 && p.dup && !ptr) { const [x, y] = cellXY(p.t); p.x = x; p.y = y; p.r = p.tr * pitch * 0.48; p.c = p.tc; continue }
      const [tx, ty] = cellXY(p.t)
      let x = mix(p.fx, tx, e), y = mix(p.fy, ty, e)
      // A sideways swing mid-flight, so the dots curve instead of sliding in straight lines.
      const dx = tx - p.fx, dy = ty - p.fy, sw = Math.sin(Math.PI * e) * 0.22 * p.sw
      x += -dy * sw; y += dx * sw
      if (ptr) {
        const qx = x - ptr[0], qy = y - ptr[1], d = Math.hypot(qx, qy), R = 80
        if (d < R && d > 0.01) { const f = (1 - d / R) ** 2 * 18; x += (qx / d) * f; y += (qy / d) * f }
      }
      p.x = x; p.y = y
      p.r = mix(p.fr, p.tr * pitch * 0.48, e) * (k >= 1 ? 1 + Math.sin(now * 0.002 + p.ph) * 0.05 : 1)
      p.c = k >= 1 ? p.tc : [0, 1, 2].map((j) => mix(p.fc[j], p.tc[j], e) | 0)
      c.fillStyle = `rgb(${p.c[0]},${p.c[1]},${p.c[2]})`
      c.beginPath(); c.arc(x, y, Math.max(p.r, 0.4), 0, 6.2832); c.fill()
    }
    c.globalAlpha = 1
    if (!calm || now - t0 < DUR + 600 || ptr) kick()
  }
  const kick = () => { if (!raf && visible && !dead) raf = requestAnimationFrame(draw) }

  const on = <TEvent extends keyof HTMLElementEventMap>(el: HTMLElement, ev: TEvent, fn: (e: HTMLElementEventMap[TEvent]) => void) => {
    el.addEventListener(ev, fn as EventListener)
    offs.push(() => el.removeEventListener(ev, fn as EventListener))
  }
  if (!calm) {
    on(root, "pointermove", (e) => { if (e.pointerType !== "mouse") return; const b = root.getBoundingClientRect(); ptr = [e.clientX - b.left, e.clientY - b.top]; kick() })
    on(root, "pointerleave", () => { ptr = null })
  }
  layout()
  // Before the first logo, the dots wait scattered over the stage and gather when it scrolls in.
  ps.forEach((p) => { p.x = rnd() * W; p.y = rnd() * H; p.r = 0.6 + rnd() * 0.6; p.c = INK })
  const ro = new ResizeObserver(() => { layout(); kick() })
  ro.observe(root)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() }, { threshold: 0.2 })
  io.observe(root)
  const onVis = () => { if (!document.hidden) kick() }
  document.addEventListener("visibilitychange", onVis)
  offs.push(() => document.removeEventListener("visibilitychange", onVis))
  to(0)
  return {
    pick, release,
    destroy: () => { dead = true; if (raf) cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); offs.forEach((f) => f()) },
  }
}

// ---- The section.
export function DotShow() {
  const t = useT()
  const lang = useLang()
  const [list, setList] = useState<DotItem[]>(FIRST)
  const [cur, setCur] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const artBox = useRef<HTMLDivElement>(null)
  const ds = useRef<Engine | null>(null)

  useEffect(() => {
    if (!root.current || !canvas.current || !artBox.current) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    // 5 brands and 5 line icons at random, alternating; the rest wait in line as stand-ins.
    const pool = { brand: shuffle(brands).map((b) => brandItem(b.id)!), line: shuffle(lines).map((l) => lineItem(l.id)!) }
    const arr = Array.from({ length: 10 }, (_, i) => pool[i % 2 ? "line" : "brand"].shift()).filter((x): x is DotItem => !!x)
    setList([...arr])
    setCur(0)
    // A logo that doesn't read as dots (a photo, a gradient, almost empty) gets swapped for
    // another of the same kind, in place.
    const swap = (k: number) => {
      const next = pool[arr[k].kind].shift()
      if (!next) return false
      arr[k] = next
      setList([...arr])
      return true
    }
    const engine = dotShow(root.current, canvas.current, artBox.current, arr, calm, setCur, swap)
    ds.current = engine
    return () => { engine?.destroy(); ds.current = null }
  }, [])

  const it = list[cur] ?? list[0]
  const meta = (d: DotItem) => {
    if (d.kind === "brand") { const b = brandById.get(d.id)!; return `${catName(lang, b.category)} · ${b.background}` }
    return `Line icon · ${shortProvince(lineById.get(d.id)!)}`
  }
  const hrefOf = (d: DotItem) => (d.kind === "brand" ? `logo/${d.id}/` : `icons/${d.id}/`)

  return (
    <Sec id="inside" aria-labelledby="inside-title">
      <SecHead
        id="inside-title" eyebrow={t("What's inside", "Bên trong")}
        title={t("Logos and icons, rebuilt from tiny dots", "Logo và icon dựng lại từ những chấm nhỏ")}
        lead={t(
            "Five brands and five line icons, picked at random from the library on every visit and drawn again as a grid of dots sampled from their files. The dots move to the next one every few seconds. Pick one to hold it.",
            "Năm thương hiệu và năm line icon, chọn ngẫu nhiên từ thư viện mỗi lần bạn ghé, vẽ lại bằng một lưới chấm lấy mẫu từ chính file của chúng. Cứ vài giây các chấm lại chạy sang hình kế tiếp. Chọn một hình để giữ lại.",
          )}
      />

      <div
        ref={root} id="dotshow"
        onPointerLeave={() => ds.current?.release()}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) ds.current?.release() }}
        className="hx-dotshow relative isolate grid items-center gap-[26px] overflow-hidden rounded-[18px] border px-5 pt-[26px] pb-[30px] text-[#f6eedf] min-[900px]:min-h-[480px] min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:gap-10 min-[900px]:py-10 min-[900px]:pr-14 min-[900px]:pl-11"
      >
        <canvas ref={canvas} className="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden="true" />
        <div className="grid min-w-0 justify-items-start">
          <span className="hx-ds-eye inline-flex items-center gap-[9px] font-mono text-xs leading-none font-medium tracking-[.08em] text-[#f6eedf]/60 tabular-nums" aria-hidden="true">
            <span id="ds-count">{pad2(cur + 1)} / {pad2(list.length)}</span>
          </span>
          <b key={`${it.kind}:${it.id}`} id="ds-name" className="hx-ds-name mt-[18px] mb-2 text-[clamp(32px,4.4vw,56px)] leading-none font-semibold tracking-[-0.04em] text-balance">{it.name}</b>
          <small id="ds-cat" className="font-mono text-[12.5px] leading-[1.4] text-[#f6eedf]/60">{meta(it)}</small>
          <SiteLink
            id="ds-open" to={hrefOf(it)}
            className="group mt-[22px] inline-flex items-center gap-1.5 border-b border-[#f6eedf]/30 pb-0.5 text-[13.5px] font-medium text-[#f6eedf] transition-colors hover:border-[#e7b14c] hover:text-[#e7b14c] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7b14c]"
          >
            {t("Open it", "Mở hình này")} <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </SiteLink>
          <div role="group" aria-label={t("Logos and icons in the show", "Logo và icon đang trình chiếu")} className="mt-[26px] flex max-w-[290px] flex-wrap gap-x-[7px] gap-y-2 min-[900px]:mt-10">
            {list.map((d, i) => (
              <Tooltip key={`${i}-${d.kind}:${d.id}`}>
                <TooltipTrigger asChild>
                  <button
                    type="button" aria-pressed={i === cur} onClick={() => ds.current?.pick(i)}
                    className="group relative rounded-xl border border-[#f6eedf]/15 bg-[#f6eedf]/[.04] p-1 transition-[border-color,transform,background-color] duration-200 outline-none hover:-translate-y-px hover:border-[#f6eedf]/35 focus-visible:ring-2 focus-visible:ring-[#e7b14c] aria-pressed:border-[#e7b14c] aria-pressed:bg-[#e7b14c]/10"
                  >
                    {d.kind === "line"
                      ? <img src={`/logos/lines/${d.id}.svg`} alt="" width={40} height={40} loading="lazy" className="block size-10 rounded-lg bg-[#f6eedf] p-1.5" />
                      : <img src={`/thumbs/brands/${d.id}.png`} alt="" width={40} height={40} loading="lazy" className="block size-10 rounded-lg" style={{ background: brandById.get(d.id)?.background }} />}
                    <span className="sr-only">{d.name}</span>
                    <i className="absolute -bottom-[9px] left-1/2 -ml-0.5 size-1 rounded-full bg-[#e7b14c] opacity-0 transition-opacity group-aria-pressed:opacity-100" aria-hidden="true" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>{d.name}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
        <div ref={artBox} id="ds-art" role="img" aria-label={it.name} className="row-start-1 aspect-square w-[min(100%,320px)] justify-self-center min-[900px]:row-auto min-[900px]:w-[400px]" />
      </div>
    </Sec>
  )
}
