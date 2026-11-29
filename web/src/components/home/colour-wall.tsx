// Bảng màu: every brand tile and bank colour in the library, repeats merged into one swatch,
// sorted by hue with the greys last. The readout follows the pointer and keyboard focus; a click
// copies the hex.
import { useState } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { Sec, SecHead } from "@/components/home/section"
import { SiteLink } from "@/components/site/site-link"
import { copyText } from "@/lib/actions"
import { banks, brands, catName } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"

type Swatch = {
  id: string; name: string; hex: string; img: string; more: number
  /** A brand category (translated when shown), or null for a bank. */
  category: string | null
  hsl: [number, number, number]
}

function hsl(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  let h = 0
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [(h * 60 + 360) % 360, s, l]
}

// Identical colours share one swatch (dozens of tiles sit on plain white).
const SWATCHES: Swatch[] = (() => {
  const shared = new Map<string, Omit<Swatch, "hsl">>()
  for (const s of [
    ...brands.map((b) => ({ id: b.id, name: b.name, hex: b.background.toUpperCase(), category: b.category, img: `/thumbs/brands/${b.id}.png` })),
    ...banks.map((b) => ({ id: b.id, name: b.name, hex: b.color.toUpperCase(), category: null, img: b.logos.color ? `/logos/${b.logos.color.file}` : "" })),
  ]) {
    const seen = shared.get(s.hex)
    if (seen) seen.more++
    else shared.set(s.hex, { ...s, more: 0 })
  }
  const grey = (c: Swatch) => c.hsl[1] < 0.15 || c.hsl[2] > 0.94 || c.hsl[2] < 0.08
  return [...shared.values()].map((s) => ({ ...s, hsl: hsl(s.hex) }))
    .sort((a, b) => {
      const ga = grey(a), gb = grey(b)
      if (ga !== gb) return ga ? 1 : -1
      if (ga) return b.hsl[2] - a.hsl[2]
      // Start the circle a little before red, so reds sit together at the front.
      const ha = Math.floor(((a.hsl[0] + 20) % 360) / 12), hb = Math.floor(((b.hsl[0] + 20) % 360) / 12)
      return ha - hb || b.hsl[2] - a.hsl[2]
    })
})()
const N_LOGOS = brands.length + banks.length
const who = (s: Swatch) => (s.more ? `${s.name} +${s.more}` : s.name)

export function ColourWall() {
  const t = useT()
  const lang = useLang()
  const [at, setAt] = useState(0)
  const kind = (s: Swatch) =>
    s.more ? t(`${s.more + 1} logos`, `${s.more + 1} logo`) : s.category ? catName(lang, s.category) : t("Bank", "Ngân hàng")
  const show = (el: EventTarget | null) => {
    const b = el instanceof Element ? el.closest<HTMLButtonElement>("button[data-i]") : null
    if (b) setAt(+b.dataset.i!)
  }
  const cur = SWATCHES[at]

  return (
    <Sec id="colours" aria-labelledby="cw-title">
      <SecHead
        id="cw-title" eyebrow={t("Colours", "Bảng màu")}
        title={t(`${SWATCHES.length} colours from ${N_LOGOS} logos, sorted by hue`, `${SWATCHES.length} màu từ ${N_LOGOS} logo, xếp theo sắc độ`)}
        lead={t(
            "Every tile and bank colour in the library, with repeats merged. Point at one to see whose it is, click to copy the hex. Use it for a fallback tile, a chart series or a theme that matches the logo.",
            "Mọi màu nền tile và màu ngân hàng trong thư viện, màu trùng gộp làm một. Trỏ vào một ô để xem màu của ai, bấm để chép mã hex. Dùng cho tile dự phòng, màu biểu đồ hay giao diện hợp với logo.",
          )}
      />

      <div className="grid gap-3">
        <div
          id="cw-grid"
          className="grid grid-cols-[repeat(auto-fill,minmax(24px,1fr))] gap-[3px] rounded-[14px] border bg-panel p-2 sm:grid-cols-[repeat(auto-fill,minmax(30px,1fr))] sm:p-2.5"
          onPointerOver={(e) => show(e.target)}
          onFocus={(e) => show(e.target)}
        >
          {SWATCHES.map((s, i) => (
            <button
              key={s.hex} type="button" data-i={i}
              aria-label={`${who(s)} ${s.hex}`}
              style={{ background: s.hex }}
              className="relative aspect-square rounded-[5px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.06)] transition-[transform,box-shadow] duration-150 ease-[cubic-bezier(.2,.8,.2,1)] outline-none hover:z-10 hover:scale-[1.35] hover:shadow-[0_0_0_2px_var(--background),0_0_0_3px_var(--foreground),0_8px_18px_-6px_rgb(0_0_0/.6)] focus-visible:z-10 focus-visible:scale-[1.35] focus-visible:shadow-[0_0_0_2px_var(--background),0_0_0_3px_var(--foreground),0_8px_18px_-6px_rgb(0_0_0/.6)] active:scale-[1.2]"
              onClick={() => copyText(s.hex, `${t("Copied", "Đã chép")} ${s.hex} · ${who(s)}`, t("Couldn't copy. Select the text instead.", "Không chép được. Hãy bôi đen để chép."), ["copy-hex", s.id])}
            />
          ))}
        </div>

        <div id="cw-read" aria-live="polite" className="flex min-h-16 flex-wrap items-center gap-3 rounded-xl border bg-panel px-3.5 py-2.5 sm:flex-nowrap">
          <span className="size-10 flex-none rounded-[9px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.12)] transition-colors duration-200" style={{ background: cur.hex }} />
          <span className="mr-auto min-w-0">
            <b className="block truncate text-[14.5px] font-semibold">{who(cur)}</b>
            <small className="font-mono text-xs text-muted-foreground">{cur.hex} · {kind(cur)}</small>
          </span>
          {cur.img && (cur.category
            ? <img key={cur.img} className="size-9 rounded-[9px]" src={cur.img} alt="" width={36} height={36} style={{ background: cur.hex }} />
            : <span className="grid h-9 place-items-center rounded-lg bg-plate px-2.5"><img key={cur.img} className="h-[18px] w-auto max-w-[110px]" src={cur.img} alt="" /></span>)}
          <SiteLink
            to={`logo/${cur.id}/`}
            className="inline-flex items-center gap-1 rounded-lg border border-input px-2.5 py-1.5 text-[13px] text-secondary-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
          >
            {t("Open", "Mở")} <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </SiteLink>
        </div>
      </div>
    </Sec>
  )
}
