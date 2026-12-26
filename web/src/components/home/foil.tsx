// The sponsor cards on the home page, drawn as foil trading cards: a turning rainbow edge, the logo
// on its own colour, a shine that crosses the picture, and a tilt that follows the mouse
// (styles/home.css, .hp-foil).
import { useEffect, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import { SponsorLink, SponsorLogo } from "@/components/site/sponsor-card"
import { taglineOf, type Sponsor } from "@/content/sponsor"
import { useLang } from "@/lib/i18n"
import { siteFile } from "@/lib/tech-file"
import { cn } from "@/lib/utils"
import { reducedMotion } from "./section"

/** The lean of the cards as they lie in the row. */
const LEAN = [-2.5, 1.5, -1.5, 2.5]
export const NAME = "text-[15px] leading-[21px] font-bold sm:text-[19px] sm:leading-[26px]"
export const LINE = "line-clamp-3 text-[12.5px] leading-[18px] font-medium text-pretty text-muted-foreground sm:text-sm sm:leading-[21px]"

/**
 * What the picture says about itself: its main colour, and whether it is a tile that fills its square
 * or a mark with clear corners. Read from a small copy once, so a new sponsor needs nothing set by
 * hand. A grey logo has no colour, and its card stays grey.
 */
function useLook(src: string) {
  const [look, setLook] = useState<{ colour?: string; full: boolean }>({ full: false })
  useEffect(() => {
    let on = true
    const img = new Image()
    img.crossOrigin = "anonymous" // a brand tile comes from jsDelivr
    img.onload = () => {
      try {
        const N = 32, c = document.createElement("canvas")
        c.width = c.height = N
        const ctx = c.getContext("2d", { willReadFrequently: true })
        if (!ctx) return
        ctx.drawImage(img, 0, 0, N, N)
        const d = ctx.getImageData(0, 0, N, N).data
        // The hue with the most colour in it, and the mean of its pixels.
        const bins = Array.from({ length: 18 }, () => [0, 0, 0, 0])
        for (let i = 0; i < d.length; i += 4) {
          const [r, g, b, a] = d.subarray(i, i + 4), top = Math.max(r, g, b), low = Math.min(r, g, b), s = top - low
          if (a < 128 || s < 40) continue
          const h = top === r ? ((g - b) / s + 6) % 6 : top === g ? (b - r) / s + 2 : (r - g) / s + 4
          const bin = bins[Math.floor(h * 3) % 18]
          bin[0] += r * s; bin[1] += g * s; bin[2] += b * s; bin[3] += s
        }
        const best = bins.reduce((a, b) => (b[3] > a[3] ? b : a))
        const full = [[N / 2, 1], [N / 2, N - 2], [1, N / 2], [N - 2, N / 2]].every(([x, y]) => d[(y * N + x) * 4 + 3] > 200)
        if (on) setLook({ colour: best[3] > 1500 ? `rgb(${best.slice(0, 3).map((v) => Math.round(v / best[3])).join(" ")})` : undefined, full })
      } catch { /* a picture the browser will not let us read: the card stays grey */ }
    }
    img.src = siteFile(src)
    return () => { on = false }
  }, [src])
  return look
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || reducedMotion()) return
  const el = e.currentTarget, r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty("--y", `${(x * 16).toFixed(1)}deg`)
  el.style.setProperty("--x", `${(y * -12).toFixed(1)}deg`)
  el.style.setProperty("--m", `${(x * 60).toFixed(0)}%`)
}
const flat = (e: PointerEvent<HTMLElement>) => { for (const p of ["--x", "--y", "--m"]) e.currentTarget.style.removeProperty(p) }

const no = (n: number, of: number) => `${String(n).padStart(2, "0")}/${of}`
function Face({ n, of, art, children }: { n: number; of: number; art: ReactNode; children: ReactNode }) {
  return (
    <span className="hp-foil-in">
      <span className="hp-foil-art">{art}<span className="hp-foil-no" aria-hidden="true">{no(n, of)}</span></span>
      <span className="hp-foil-words">{children}</span>
    </span>
  )
}

export function FoilCard({ s, n, of }: { s: Sponsor; n: number; of: number }) {
  const lang = useLang()
  const { colour, full } = useLook(s.logo)
  return (
    <SponsorLink s={s} title={`${s.name} · ${taglineOf(s, lang)}`} onPointerMove={tilt} onPointerLeave={flat} className="hp-foil"
      style={{ "--c": colour, "--r": `${LEAN[(n - 1) % 4]}deg`, "--d": `${((n - 1) * -1.8).toFixed(1)}s` } as CSSProperties}>
      <Face n={n} of={of}
        // The tile is white in both themes, so the logo is always the one drawn for a light page.
        art={<span className={cn("hp-foil-tile", full && "is-full")}><SponsorLogo src={s.logo} className={cn("text-[#171717]", full ? "size-full rounded-none p-0" : "size-3/4")} /></span>}>
        <span className={NAME}>{s.name}</span>
        <span className={LINE}>{taglineOf(s, lang)}</span>
      </Face>
    </SponsorLink>
  )
}

/** The next card in the row, still open. */
export function OpenCard({ n, of, art, children }: { n: number; of: number; art: ReactNode; children: ReactNode }) {
  return <div className="hp-foil is-open" style={{ "--r": `${LEAN[(n - 1) % 4]}deg` } as CSSProperties}><Face n={n} of={of} art={art}>{children}</Face></div>
}
