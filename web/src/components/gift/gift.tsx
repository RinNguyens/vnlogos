// A gift for sponsors, over the whole screen: a closed gift on white; a tap opens it, the lights go
// out and the sponsor card comes out with its offer. Opened by itself while an event runs
// (./gift-host.tsx). Approved on the canvas "vnlogos: 5 món quà cho nhà tài trợ": keep the look there.
import { Dialog as DialogPrimitive } from "radix-ui"
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import { SiteLink } from "@/components/site/site-link"
import { SPONSOR, priceIn } from "@/content/sponsor"
import { LOCALE, useLang, useT, type Lang, type T } from "@/lib/i18n"
import type { Gift, GiftId } from "@/lib/gifts"
import { cn } from "@/lib/utils"
import { ART } from "./gift-art"
import { GiftStage, layout, type Layout, type Mode } from "./gift-stage"
import "./gift.css"

const FULL = SPONSOR.card
/** What vnlogos did in its first three weeks, 29 November to 17 December 2026 (stats page). */
const PROOF = { downloads: 39329, views: 14081 }

/** How each one bursts, and the second its card comes out. */
const MOTION: Record<GiftId, { mode: Mode; at: number }> = {
  "new-year": { mode: "confetti", at: 0.95 },
  stars: { mode: "star", at: 1.45 },
  v1: { mode: "streak", at: 1.1 },
  "black-friday": { mode: "glint", at: 1.25 },
  birthday: { mode: "confetti", at: 1.35 },
}

function words(id: GiftId, t: T): { title: string; line: string; head: string } {
  switch (id) {
    case "new-year": return {
      title: t("New Year 2027", "Năm mới 2027"),
      line: t("Start the year in front of developers.", "Mở đầu năm bằng một chỗ đứng trước mắt dev."),
      head: t("New year. Let developers see your product first.", "Năm mới, để dev thấy sản phẩm của bạn trước."),
    }
    case "stars": return {
      title: t("500 stars", "Cột mốc 500 star"),
      line: t("Each dot is someone who starred us on GitHub.", "Mỗi chấm là một người đã bấm star trên GitHub."),
      head: t("500 developers picked vnlogos. Your turn.", "500 dev đã chọn vnlogos. Tới lượt bạn."),
    }
    case "v1": return {
      title: t("Version 1.0 is out", "Ra mắt bản 1.0"),
      line: t("A parcel just arrived. There is a place for you inside.", "Một kiện hàng vừa tới. Bên trong có chỗ cho bạn."),
      head: t("Go out with 1.0, there from day one.", "Đi cùng bản 1.0, có mặt từ ngày đầu."),
    }
    case "black-friday": return {
      title: t("Black Friday", "Black Friday"),
      line: t("The lowest price of the year, for five days only.", "Mức giá thấp nhất trong năm, mở được đúng 5 ngày."),
      head: t("The year's lowest price for the easiest place to see.", "Giá thấp nhất năm cho chỗ dễ thấy nhất."),
    }
    case "birthday": return {
      title: t("vnlogos turns one", "vnlogos tròn 1 tuổi"),
      line: t("Tap to blow out the candle. This year's gift is for sponsors.", "Bấm để thổi nến. Quà năm nay dành cho nhà tài trợ."),
      head: t("One year done. The next one has your name on it.", "Một năm đã xong. Năm sau có tên bạn."),
    }
  }
}

/** "1 đến 7/1/2027" in Vietnamese, "1–7 January 2027" in English, and each other language its own way. */
function span(from: string, to: string, lang: Lang) {
  const a = new Date(`${from}T00:00:00`), b = new Date(`${to}T00:00:00`)
  if (lang === "vi") {
    const m = (d: Date) => `/${d.getMonth() + 1}`
    return `${a.getDate()}${m(a) === m(b) ? "" : m(a)}${a.getFullYear() === b.getFullYear() ? "" : `/${a.getFullYear()}`} đến ${b.getDate()}${m(b)}/${b.getFullYear()}`
  }
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : LOCALE[lang], { day: "numeric", month: "long", year: "numeric" }).formatRange(a, b)
}

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/** The price rolls down from the full one as the offer slides in. Read out once, as it ends. */
function Price({ to, lang }: { to: Gift; lang: Lang }) {
  const [now, setNow] = useState<{ vnd: number; usd: number }>(() => (still() ? to : FULL))
  useEffect(() => {
    if (still()) return
    const start = performance.now() + 2500
    const id = setInterval(() => {
      const k = Math.max(0, Math.min(1, (performance.now() - start) / 900)), e = 1 - Math.pow(1 - k, 4)
      setNow(k === 1 ? to : {
        vnd: Math.round((FULL.vnd + (to.vnd - FULL.vnd) * e) / 1000) * 1000,
        usd: Math.round((FULL.usd + (to.usd - FULL.usd) * e) * 10) / 10,
      })
      if (k === 1) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [to])
  return <><b aria-hidden="true">{priceIn(lang, now)}</b><span className="sr-only">{priceIn(lang, to)}</span></>
}

function Stage({ gift, onClose }: { gift: Gift; onClose: () => void }) {
  const t = useT()
  const lang = useLang()
  const [g, setG] = useState<Layout>(() => layout(document.documentElement.clientWidth, window.innerHeight))
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<GiftStage | null>(null)
  const head = useRef<HTMLHeadingElement>(null)
  const { mode, at } = MOTION[gift.id]
  const w = words(gift.id, t)
  const extra = gift.days - SPONSOR.card.days

  useLayoutEffect(() => {
    if (!canvas.current) return
    const s = stage.current = new GiftStage(canvas.current, mode, at, layout(document.documentElement.clientWidth, window.innerHeight), still())
    const size = () => { const n = layout(document.documentElement.clientWidth, window.innerHeight); setG(n); s.resize(n) }
    window.addEventListener("resize", size)
    return () => { window.removeEventListener("resize", size); s.stop() }
  }, [mode, at])

  useEffect(() => {
    if (!open) return
    stage.current?.open()
    head.current?.focus({ preventScroll: true })
  }, [open])

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(id)
  }, [copied])

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (still()) return
    const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style
    s.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 30}deg`)
    s.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 22}deg`)
  }
  const level = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg") }

  const rows: [string, ReactNode][] = [
    [t("Offer", "Ưu đãi"), t(`${gift.off}% off`, `Giảm ${gift.off}%`)],
    [t("Card stays up", "Thẻ hiện"), extra
      ? t(`${SPONSOR.card.days} days, plus ${extra} free`, `${SPONSOR.card.days} ngày, tặng thêm ${extra} ngày`)
      : t(`${SPONSOR.card.days} days`, `${SPONSOR.card.days} ngày`)],
    [t("Where", "Vị trí"), t("First in the logo grid, on every logo and icon page", "Đầu lưới logo, mọi trang logo và icon")],
    [t("Available", "Nhận quà"), span(gift.from, gift.to, lang)],
  ]
  const n = (x: number) => x.toLocaleString(LOCALE[lang])
  const px = (x: number) => `${x}px`
  const vars = { "--t": `${at}s`, "--h": px(g.h), "--k": g.k, "--ox": px(g.ox), "--oy": px(g.oy), "--x": px(g.x), "--y": px(g.y), "--c": g.c, "--s": g.s, "--dx": px(g.dx), "--dy": px(g.dy), "--of": px(g.of) } as CSSProperties
  const i = (k: number) => ({ "--i": k }) as CSSProperties

  return (
    <DialogPrimitive.Content data-gift={gift.id} aria-describedby={undefined} className={cn("gf print:hidden", open && "open", g.tall && "tall")} style={vars}
      onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus() }} tabIndex={-1}>
      <div className="bd">
        <canvas ref={canvas} className="cv" aria-hidden="true" />
        <div className="st">
          <div className="sc" aria-hidden="true">
            <div className="glow" /><div className="rays" />
            {ART[gift.id] && <div className="sh" />}
            <div className="bob">{ART[gift.id]}</div>
            <button type="button" className="hit" tabIndex={-1} onClick={() => setOpen(true)} />
          </div>
          <div className="sc top" aria-hidden="true">
            <div className="cw"><div className="cf"><div className="ci" onPointerMove={tilt} onPointerLeave={level}>
              <div className="b"><div className="in">vnlogos</div></div>
              <div className="f"><div className="in">
                <div className="art"><span className="tag">{t("Sponsor", "Tài trợ")}</span><div className="logo">{t("Your\nlogo", "Logo\ncủa bạn")}</div></div>
                <div className="nm">{t("Sponsor card", "Thẻ tài trợ")}</div>
                <div className="ln">{t(`${gift.days} days on vnlogos`, `${gift.days} ngày trên vnlogos`)}</div>
              </div></div>
            </div></div></div>
          </div>
          <div className="cap">
            <DialogPrimitive.Title>{w.title}</DialogPrimitive.Title>
            <p>{w.line}</p>
            <button type="button" className="go" onClick={() => setOpen(true)}>{t("Open the gift", "Mở quà")}</button>
          </div>
          <div className="of">
            <h3 ref={head} tabIndex={-1} style={i(0)}>{w.head}</h3>
            <div className="pr" style={i(1)}>{open && <Price to={gift} lang={lang} />}<s>{priceIn(lang, FULL)}</s></div>
            <ul className="ls" style={i(2)}>{rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
            <div className="act" style={i(3)}>
              <SiteLink to={`sponsor/pay/?promo=${gift.code}`} className="take" onClick={onClose}><span>{t("Take this gift", "Nhận quà này")}</span></SiteLink>
              <button type="button" className="code" aria-label={t(`Copy the code ${gift.code}`, `Chép mã ${gift.code}`)}
                onClick={() => navigator.clipboard.writeText(gift.code).then(() => setCopied(true), () => {})}>{copied ? t("Copied", "Đã chép") : gift.code}</button>
            </div>
            <div className="no" style={i(4)}>{t(`${n(PROOF.downloads)} logo downloads and ${n(PROOF.views)} page views in the first three weeks.`, `${n(PROOF.downloads)} lượt tải logo và ${n(PROOF.views)} lượt xem trong ba tuần đầu.`)}</div>
          </div>
        </div>
      </div>
      <DialogPrimitive.Close className="x" aria-label={t("Close", "Đóng")}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  )
}

export default function GiftDialog({ gift, open, onClose }: { gift: Gift; open: boolean; onClose: () => void }) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={(v) => { if (!v) onClose() }}>
      <DialogPrimitive.Portal><Stage key={gift.id} gift={gift} onClose={onClose} /></DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
