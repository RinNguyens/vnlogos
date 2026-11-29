// Vẽ tay: plays the drawings back, a north-to-south trip in eight scenes. Everything on screen is a
// function of the time t, so chapters and the track can seek anywhere. Line icons draw stroke by
// stroke; dishes get a pencil underdrawing, then a brush paints the colour in, row by row.
// The stage is built by hand on the client (lengths need the nodes in the page); React draws the
// frame, the chapters and the controls around it.
import { useEffect, useRef, useState } from "react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { Sec, SecHead } from "@/components/home/section"
import { Button } from "@/components/ui/button"
import { dishes, dishById, lineById, lines, shortProvince } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Scene = { kind: "line" | "dish"; id: string; name: string; place: string; file: string }
const SCENES: Scene[] = ([["line", "chua-mot-cot"], ["dish", "pho-bo"], ["line", "ao-dai-hue"], ["dish", "bun-bo-hue"], ["line", "chua-cau-hoi-an"], ["dish", "banh-mi-hoi-an"], ["line", "cho-ben-thanh"], ["dish", "com-tam"]] as const)
  .flatMap(([kind, id]): Scene[] => {
    if (kind === "line") { const l = lineById.get(id); return l ? [{ kind, id, name: l.name, place: shortProvince(l), file: l.logo.file }] : [] }
    const d = dishById.get(id)
    return d ? [{ kind, id, name: d.name, place: d.place, file: d.logos.icon.file }] : []
  })

const LEAD = 0.35, LIFT = 0.12, HOLD = 1.5, PAINT = 3.4
const NS = "http://www.w3.org/2000/svg"
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const pad2 = (n: number) => String(n).padStart(2, "0")
const mmss = (s: number) => `${Math.floor(s / 60)}:${pad2(Math.floor(s % 60))}`

// The brush's path over a 200 × 200 dish: left to right, then back, one row at a time.
let BRUSH = "M-6 8"
for (let y = 8, r = 0; y <= 204; y += 24, r++) BRUSH += `${r ? ` L${r % 2 ? 206 : -6} ${y}` : ""} L${r % 2 ? -6 : 206} ${y}`

type Seg = { el: SVGGeometryElement; len: number; start: number; dur: number }
type Built = Scene & { i: number; node: SVGSVGElement; segs: Seg[]; end: number; start: number; dur: number }

/** The file as an inline SVG element, without its title and role. */
function parse(text: string, kind: Scene["kind"]): SVGSVGElement | null {
  const clean = text.trim().replace(/<\?xml[^>]*>/, "").replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "")
  const doc = new DOMParser().parseFromString(clean, "image/svg+xml")
  const svg = doc.documentElement as unknown as SVGSVGElement
  if (svg.nodeName !== "svg") return null
  svg.setAttribute("aria-hidden", "true")
  svg.setAttribute("focusable", "false")
  if (kind === "line") { svg.removeAttribute("width"); svg.removeAttribute("height") }
  return document.importNode(svg, true)
}

export function DrawnReel() {
  const t = useT()
  const fig = useRef<HTMLElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const pen = useRef<SVGSVGElement>(null)
  const fill = useRef<HTMLElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const ctl = useRef<{ seek: (to: number, go?: boolean) => void; toggle: () => void; at: () => number; total: number; startOf: (i: number) => number; playing: () => boolean } | null>(null)
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let dead = false, raf = 0
    const cleanups: (() => void)[] = []
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches

    Promise.all(SCENES.map((sc) => fetch(`/logos/${sc.file}`).then((r) => (r.ok ? r.text() : Promise.reject(r.status))))).then((texts) => {
      if (dead || !stage.current || !screen.current || !pen.current || !fig.current) return
      const st = stage.current, scr = screen.current, pn = pen.current, root = fig.current

      // Build each scene once and measure it.
      const built: Built[] = []
      let total = 0
      SCENES.forEach((sc, i) => {
        const art = parse(texts[i], sc.kind)
        if (!art) return
        let node: SVGSVGElement
        if (sc.kind === "line") {
          art.setAttribute("class", "hx-rl-line")
          node = art
        } else {
          art.setAttribute("id", `rl-dish-${i}`)
          art.setAttribute("width", "200")
          art.setAttribute("height", "200")
          node = document.createElementNS(NS, "svg")
          node.setAttribute("viewBox", "0 0 200 200")
          node.setAttribute("aria-hidden", "true")
          node.innerHTML = `<defs><mask id="rl-mask-${i}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240"><path d="${BRUSH}" fill="none" stroke="#fff" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/></mask></defs><use href="#rl-dish-${i}" class="hx-rl-ghost"/><g mask="url(#rl-mask-${i})"></g>`
          node.lastElementChild!.append(art)
        }
        st.append(node)
        let segs: Seg[], end: number
        if (sc.kind === "line") {
          const parts = [...node.querySelectorAll<SVGGeometryElement>("path, circle, ellipse, line, polyline, polygon, rect")]
          const lens = parts.map((p) => p.getTotalLength())
          const L = lens.reduce((a, b) => a + b, 0) || 1
          const drawTime = clamp(L / 26, 2.6, 4.2)
          let at = LEAD
          segs = parts.map((el, k) => {
            const seg = { el, len: lens[k], start: at, dur: Math.max(0.12, (drawTime * lens[k]) / L) }
            at += seg.dur + LIFT
            el.style.strokeDasharray = `${seg.len} ${seg.len}`
            return seg
          })
          end = at - LIFT
        } else {
          const el = node.querySelector<SVGGeometryElement>("mask path")!
          segs = [{ el, len: el.getTotalLength(), start: LEAD, dur: PAINT }]
          el.style.strokeDasharray = `${segs[0].len} ${segs[0].len}`
          end = LEAD + PAINT
        }
        node.remove()
        const dur = end + HOLD
        built.push({ ...sc, i, node, segs, end, start: total, dur })
        total += dur
      })
      if (!built.length) return

      // ---- One frame.
      let shown = -1
      function render(tt: number) {
        let k = built.findIndex((s) => tt < s.start + s.dur)
        if (k < 0) k = built.length - 1
        const sc = built[k], local = tt - sc.start
        if (shown !== sc.i) {
          shown = sc.i
          st.replaceChildren(sc.node)
          setScene(sc.i)
          bars.current.forEach((b, j) => { if (b && j !== sc.i) b.style.width = "0" })
        }
        let tip: [SVGGeometryElement, number] | null = null
        for (const s of sc.segs) {
          const p = clamp((local - s.start) / s.dur)
          s.el.style.strokeDashoffset = String(s.len * (1 - p))
          if (local >= s.start) tip = [s.el, s.len * p]
        }
        const bar = bars.current[sc.i]
        if (bar) bar.style.width = `${clamp(local / sc.end) * 100}%`
        // The pen sits on the tip of whatever is being drawn, and lifts off once the scene is done.
        const drawing = !!tip && local < sc.end + 0.05
        pn.classList.toggle("off", !drawing)
        if (drawing && tip) {
          const [el, at] = tip, pt = el.getPointAtLength(at), m = el.getScreenCTM(), r = scr.getBoundingClientRect()
          if (m) {
            const sp = new DOMPoint(pt.x, pt.y).matrixTransform(m)
            pn.style.transform = `translate(${(sp.x - r.left - 2.7).toFixed(1)}px, ${(sp.y - r.top - 41).toFixed(1)}px)`
          }
        }
        const pc = (tt / total) * 100
        if (fill.current) fill.current.style.width = `${pc}%`
        track.current?.setAttribute("aria-valuenow", String(Math.round(pc)))
        track.current?.setAttribute("aria-valuetext", `${mmss(tt)} / ${mmss(total)}, ${pad2(sc.i + 1)} ${sc.name}`)
        if (clock.current) clock.current.textContent = `${mmss(tt)} / ${mmss(total)}`
      }

      // ---- Playback.
      let tt = calm ? built[0].end : 0, on = false, wanted = !calm, visible = false, last = 0
      const loop = (now: number) => {
        raf = 0
        if (!on || dead) return
        tt = (tt + Math.min(0.1, (now - last) / 1000)) % total
        last = now
        render(tt)
        raf = requestAnimationFrame(loop)
      }
      const setOn = (v: boolean) => {
        if (v === on) return
        on = v
        setPlaying(v)
        if (v) { last = performance.now(); if (!raf) raf = requestAnimationFrame(loop) }
      }
      const settle = () => setOn(wanted && visible && !document.hidden)
      const seek = (to: number, go = true) => { tt = clamp(to, 0, total - 0.01); render(tt); if (go) { wanted = true; visible = true; settle() } }
      ctl.current = {
        seek, total,
        toggle: () => { wanted = !on; setOn(wanted) },
        at: () => tt,
        startOf: (i) => built.find((b) => b.i === i)?.start ?? 0,
        playing: () => on,
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; settle() }, { threshold: 0.35 })
      io.observe(root)
      const onVis = () => settle()
      document.addEventListener("visibilitychange", onVis)
      cleanups.push(() => { io.disconnect(); document.removeEventListener("visibilitychange", onVis) })
      // Without motion, open on the first drawing finished.
      render(tt)
      setReady(true)
    }).catch(() => {})

    return () => {
      dead = true
      if (raf) cancelAnimationFrame(raf)
      cleanups.forEach((f) => f())
      ctl.current = null
      stage.current?.replaceChildren()
    }
  }, [])

  // ---- The track: click or drag to seek, arrows to step.
  const seekAt = (x: number) => {
    const c = ctl.current, r = track.current?.getBoundingClientRect()
    if (c && r) c.seek(((x - r.left) / r.width) * c.total, c.playing())
  }
  const onKey = (e: React.KeyboardEvent) => {
    const c = ctl.current
    if (!c) return
    const step = ({ ArrowRight: 2, ArrowUp: 2, ArrowLeft: -2, ArrowDown: -2, PageUp: 10, PageDown: -10, Home: -c.total, End: c.total } as Partial<Record<string, number>>)[e.key]
    if (step === undefined) return
    e.preventDefault()
    c.seek(c.at() + step, c.playing())
  }

  const sc = SCENES[scene]
  const count = `${pad2(scene + 1)} / ${pad2(SCENES.length)}`

  return (
    <Sec id="drawn" aria-labelledby="drawn-title" className="grid items-center gap-7 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[900px]:gap-12">
      <div>
        <SecHead
          id="drawn-title" eyebrow={t("Behind the icons", "Hậu trường")} className="mb-[22px]"
          title={t("Every dish and line icon is drawn by hand", "Từng món ăn, từng line icon đều được vẽ tay")}
          lead={t(
            `The ${dishes.length} dishes and ${lines.length} line icons were drawn for vnlogos, one stroke at a time, then cleaned up into SVGs that stay sharp at any size. Watch eight of them being drawn, from Hà Nội to Sài Gòn.`,
            `${dishes.length} món ăn và ${lines.length} line icon được vẽ riêng cho vnlogos, từng nét một, rồi làm sạch thành SVG sắc nét ở mọi kích thước. Xem tám hình trong số đó được vẽ ra, từ Hà Nội vào Sài Gòn.`,
          )}
        />
        <ol id="dr-chapters" className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
          {SCENES.map((s, i) => (
            <li key={s.id}>
              <button
                type="button" data-scene={i} aria-current={i === scene ? "step" : undefined} data-current={i === scene || undefined}
                onClick={() => ctl.current?.seek(ctl.current.startOf(i))}
                className="group relative flex w-full items-center gap-2 overflow-hidden rounded-[10px] border bg-card px-2.5 py-2 text-left text-secondary-foreground transition-colors outline-none hover:border-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-current:border-[color-mix(in_srgb,var(--gold)_55%,var(--border))] data-current:text-foreground sm:gap-2.5 sm:px-3 sm:py-[9px]"
              >
                <b className="font-mono text-[11px] leading-none font-medium text-muted-foreground group-data-current:text-gold">{pad2(i + 1)}</b>
                <span className="grid min-w-0 text-[13px] font-semibold">
                  <span className="truncate">{s.name}</span>
                  <small className="hidden truncate font-mono text-[11px] leading-[1.4] font-normal text-muted-foreground sm:block">{s.place}</small>
                </span>
                <i ref={(el) => { bars.current[i] = el }} className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <figure
        ref={fig} id="reel" aria-label={t("Animation: icons and dishes being drawn by hand", "Hoạt ảnh: icon và món ăn đang được vẽ tay")}
        className="m-0 overflow-hidden rounded-2xl border bg-[#0f0c0a] shadow-[0_0_0_1px_rgb(231_177_76/.08),0_20px_44px_-20px_rgb(0_0_0/.85)]"
      >
        <div ref={screen} className="hx-reel-screen relative aspect-[4/3] overflow-hidden text-[#231a13]">
          <span className="absolute top-3.5 left-4 z-[2] inline-flex items-center gap-[7px] font-mono text-[11px] leading-none font-medium tracking-[.08em] text-[#6b5a45]">
            <i className={cn("size-2 rounded-full bg-[#d8402c]", playing ? "hx-rec" : "opacity-40")} aria-hidden="true" />
            {t("DRAWING", "ĐANG VẼ")}
          </span>
          <span className="absolute top-3.5 right-4 z-[2] font-mono text-[11px] leading-none font-medium tracking-[.08em] text-[#6b5a45] tabular-nums">{count}</span>
          <div ref={stage} className="hx-reel-stage absolute inset-[13%_10%_17%]" data-kind={sc.kind} />
          {!ready && <div className="absolute inset-[13%_10%_17%] grid place-items-center" aria-hidden="true"><span className="size-[38%] animate-pulse rounded-full bg-[#231a13]/5" /></div>}
          <svg ref={pen} className="hx-pen off pointer-events-none absolute top-0 left-0 z-[2] size-11 drop-shadow-[6px_10px_6px_rgb(60_40_20/.3)]" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M3 45l4-13L34 5a4.2 4.2 0 0 1 6 0l3 3a4.2 4.2 0 0 1 0 6L16 41z" fill="#2b2119" />
            <path d="M34 5l9 9" stroke="#e7b14c" strokeWidth="3.2" />
            <path d="M7 32l9 9" stroke="#f6eedf" strokeWidth="1.6" opacity=".7" />
            <path d="M3 45l2.2-7 4.8 4.8z" fill="#c9a067" />
          </svg>
          <figcaption className="absolute bottom-3.5 left-4 z-[2] flex items-baseline gap-2 text-[15px] font-semibold text-[#231a13]">
            <b className="font-mono text-[11px] leading-none font-medium text-[#b04a17]">{pad2(scene + 1)}</b> {sc.name}
            <small className="font-mono text-[11.5px] leading-none font-normal text-[#6b5a45]">{sc.place}</small>
          </figcaption>
        </div>
        <div className="flex h-12 items-center gap-3 pr-3.5 pl-2 text-[#f6eedf]">
          <Button
            variant="ghost" size="icon" disabled={!ready}
            aria-label={playing ? t("Pause", "Tạm dừng") : t("Play", "Phát")}
            onClick={() => ctl.current?.toggle()}
            className="size-[34px] text-inherit hover:bg-white/10 hover:text-white dark:hover:bg-white/10 [&_svg]:size-[18px]"
          >
            {playing ? <PauseIcon fill="currentColor" strokeWidth={0} /> : <PlayIcon fill="currentColor" strokeWidth={0} />}
          </Button>
          <div
            ref={track} id="reel-track" role="slider" tabIndex={0}
            aria-label={t("Position", "Vị trí")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
            onKeyDown={onKey}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); seekAt(e.clientX) }}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) seekAt(e.clientX) }}
            className="group/track relative h-[18px] flex-1 cursor-pointer touch-none rounded outline-none before:absolute before:inset-x-0 before:top-[7px] before:h-1 before:rounded-sm before:bg-[#f6eedf]/20 before:content-[''] focus-visible:ring-2 focus-visible:ring-[#e7b14c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0c0a]"
          >
            <i ref={fill} className="absolute top-[7px] left-0 h-1 w-0 rounded-sm bg-[#e7b14c] after:absolute after:-top-1 after:-right-1.5 after:size-3 after:rounded-full after:bg-[#f6eedf] after:shadow-[0_1px_4px_rgb(0_0_0/.5)] after:transition-transform after:content-[''] group-hover/track:after:scale-125" />
          </div>
          <span ref={clock} className="font-mono text-xs leading-none whitespace-nowrap text-[#f6eedf]/70 tabular-nums">0:00</span>
        </div>
      </figure>
    </Sec>
  )
}
