// The hello itself (opened by ./welcome.tsx): a bronze drum (./welcome-drum.ts) with a face on its sun peeks over the card
// and holds on to its edge. Its eyes follow the pointer, and its mood follows the button under it:
// stars for the star, hearts for the sponsor, a tear for "maybe later". A tap on it beats the drum.
// On a touch screen, where nothing hovers, it goes through the first moods by itself.
// Motion: styles/home.css, .wl-*.
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { StarIcon, XIcon } from "lucide-react"
import { SiteLink } from "@/components/site/site-link"
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { REPO } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { markStarAsked } from "@/lib/star-nudge"
import { cn } from "@/lib/utils"
import { reducedMotion } from "./section"
import { DRUM } from "./welcome-drum"

type Mood = "hi" | "star" | "heart" | "sad" | "beat" | "thanks"

const HEART = "M12 20.5C5.5 16.2 3 12.7 3 9.2 3 6.3 5.2 4.2 7.8 4.2c1.7 0 3.3.9 4.2 2.5.9-1.6 2.5-2.5 4.2-2.5C18.8 4.2 21 6.3 21 9.2c0 3.5-2.5 7-9 11.3Z"
const STAR = "M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9z"
const EYES = [78, 122]

function Drum() {
  return (
    <svg viewBox="0 0 200 200" className="block size-full overflow-visible" fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform="translate(100 100)" strokeWidth="1" dangerouslySetInnerHTML={{ __html: DRUM }} />
      <g transform="translate(10 10) scale(.9)">
        <g className="wl-look">
          <g className="wl-dots" fill="var(--ink)" stroke="none">
            {EYES.map((x) => <g key={x}><ellipse cx={x} cy="90" rx="8.5" ry="11" /><circle cx={x + 3} cy="85.5" r="3" fill="var(--paper)" /></g>)}
          </g>
          {EYES.map((x) => <path key={x} className="wl-stars" d={STAR} fill="var(--ink)" stroke="none" transform={`translate(${x - 17} 73) scale(1.42)`} />)}
          {EYES.map((x) => <path key={x} className="wl-hearts" d={HEART} fill="#e8477f" stroke="none" transform={`translate(${x - 17} 73) scale(1.42)`} />)}
          <path className="wl-brows" d="M66 77l15-6M134 77l-15-6" strokeWidth="4.5" />
          <path className="wl-smile" d="M85 113q15 13 30 0" strokeWidth="5" />
          <path className="wl-laugh" d="M82 111h36c0 11-7 19-18 19s-18-8-18-19z" fill="var(--ink)" strokeWidth="4" />
          <path className="wl-frown" d="M88 121q12-10 24 0" strokeWidth="5" />
        </g>
        <path className="wl-tear" d="M131 103c4 5.5 6 8.5 6 11.5a6 6 0 0 1-12 0c0-3 2-6 6-11.5z" fill="#7db4ee" stroke="none" />
      </g>
    </svg>
  )
}

/** Four fingers over the edge of the card. */
const Hand = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 46 28" className={cn("wl-hand absolute -top-[13px] z-20 h-7 w-[46px]", className)} fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" aria-hidden="true">
    {[2, 12.5, 23, 33.5].map((x, i) => <rect key={x} x={x} y={i % 3 ? 2 : 4.5} width="10.5" height={i % 3 ? 23 : 19} rx="5.25" />)}
  </svg>
)

/** Each star's flight when the star button is pressed: sideways, up, turn, wait in ms. */
const FLIGHTS = [[-150, 60, -200, 0], [-112, 96, 160, 40], [-74, 78, -140, 90], [-36, 104, 220, 20], [0, 88, -180, 70], [38, 108, 150, 10], [76, 80, -220, 100], [114, 94, 180, 50], [150, 62, -160, 30]]

const BUTTON = "group/wl flex min-h-[60px] w-full items-center gap-3.5 text-left outline-none transition-[background-color,scale] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[.98] motion-reduce:transition-none"

export default function WelcomeDialog({ open, onClose, onDone }: { open: boolean; onClose: () => void; onDone: () => void }) {
  const t = useT()
  const [mood, setMood] = useState<Mood>("hi")
  const [starred, setStarred] = useState(0)
  const [beats, setBeats] = useState(0)
  const content = useRef<HTMLDivElement>(null)
  const drum = useRef<HTMLButtonElement>(null)
  const rest: Mood = starred ? "thanks" : "hi"

  useEffect(() => {
    if (!open || reducedMotion()) return
    const look = (e: PointerEvent) => {
      const el = drum.current
      if (!el || e.pointerType !== "mouse") return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, far = Math.max(140, Math.hypot(x, y))
      el.style.setProperty("--ex", `${((x / far) * 8).toFixed(1)}px`)
      el.style.setProperty("--ey", `${((y / far) * 7).toFixed(1)}px`)
    }
    addEventListener("pointermove", look)
    return () => removeEventListener("pointermove", look)
  }, [open])

  useEffect(() => {
    if (!open || starred || reducedMotion() || !matchMedia("(hover: none)").matches) return
    const turn: Mood[] = ["hi", "star", "heart"]
    let i = 0
    const id = setInterval(() => setMood(turn[++i % turn.length]), 2600)
    return () => clearInterval(id)
  }, [open, starred])

  const says: Record<Mood, string> = {
    hi: t("Hi! I'm the drum.", "Chào bạn, mình\u00a0là\u00a0trống!"),
    star: t("Ooh, shiny!", "Ôi, sáng cả mặt trống!"),
    heart: t("My heart goes boom boom!", "Tim mình đập thùng thình!"),
    sad: t("Okay… see you around.", "Thôi, hẹn bạn lần sau…"),
    beat: t("Boom!", "Thùng!"),
    thanks: t("Thank you so much!", "Cảm ơn bạn nhiều nha!"),
  }
  /** The mood while the pointer or the focus is on a button. */
  const feel = (m: Mood) => ({
    onPointerEnter: (e: { pointerType: string }) => { if (e.pointerType === "mouse") setMood(m) },
    onPointerLeave: (e: { pointerType: string }) => { if (e.pointerType === "mouse") setMood(rest) },
    onFocus: () => setMood(m),
    onBlur: () => setMood(rest),
  })

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose() }}>
      <DialogPortal>
        <DialogOverlay className="bg-black/25" />
        <DialogPrimitive.Content ref={content} tabIndex={-1}
          // Focus goes to the dialog, not to its first button: Enter must not open GitHub by accident.
          onOpenAutoFocus={(e) => { e.preventDefault(); content.current?.focus() }}
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[432px] -translate-x-1/2 -translate-y-1/2 overflow-x-hidden overflow-y-auto rounded-[30px] bg-muted p-2 text-foreground shadow-[0_32px_80px_-24px_rgb(0_0_0/.45)] duration-200 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 dark:ring-1 dark:ring-foreground/10">
          <div className="relative h-[172px] max-[359px]:h-[134px]">
            <button ref={drum} type="button" data-mood={mood} aria-label={t("Beat the drum", "Gõ trống")}
              onClick={() => { setBeats(beats + 1); setMood("beat") }}
              className="wl-drum absolute top-[24px] left-[18px] size-[188px] cursor-pointer rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 max-[380px]:left-[4px] max-[359px]:size-[142px]">
              <span key={beats} className={cn("block size-full", beats > 0 && "wl-hit")}><Drum /></span>
              {beats > 0 && <span key={`r${beats}`} className="wl-wave" aria-hidden="true" />}
            </button>
            <p aria-hidden="true" className="wl-say absolute top-[52px] right-[14px] left-[214px] flex justify-start max-[380px]:right-[6px] max-[380px]:left-[196px] max-[359px]:top-[44px] max-[359px]:left-[152px]">
              <span key={mood} className="relative rounded-[18px] rounded-bl-[5px] bg-card px-3.5 py-2.5 text-[14.5px] leading-[20px] font-semibold">{says[mood]}</span>
            </p>
            {starred > 0 && (
              <span key={starred} className="hp-burst wl-burst" aria-hidden="true">
                {FLIGHTS.map(([x, up, turn, wait]) => (
                  <span key={x} style={{ "--x": `${x}px`, "--up": `${-up}px`, "--turn": `${turn}deg`, "--wait": `${wait}ms` } as CSSProperties}>
                    <span><StarIcon className="size-6 fill-current" /></span>
                  </span>
                ))}
              </span>
            )}
          </div>

          <div className="relative z-10 rounded-[23px] bg-card px-5 pt-7 pb-3 sm:px-6">
            <Hand className="left-[14px] max-[380px]:left-0" /><Hand className="left-[162px] max-[380px]:left-[148px] max-[359px]:left-[107px]" />
            <DialogTitle className="text-[23px] leading-[1.2] font-bold tracking-[-0.6px] text-balance whitespace-pre-line">
              {t("The logos are free. My lunch isn't.", "Logo thì miễn phí,\ntô phở của mình thì không.")}
            </DialogTitle>
            <DialogDescription className="mt-2.5 text-[15px] leading-[23px] text-pretty">
              {t("One person makes and looks after vnlogos. If it helps you, leave a star. Or become a sponsor and put more beef in the phở.",
                "vnlogos do đúng một người làm và trông coi. Thấy có ích thì thả một star, hoặc tài trợ để tô phở có thêm thịt.")}
            </DialogDescription>

            <div className="mt-5 grid gap-2.5">
              <a href={REPO} target="_blank" rel="noopener" {...feel("star")}
                onClick={() => { markStarAsked(); onDone(); setStarred(starred + 1); setMood("thanks") }}
                className={cn(BUTTON, "rounded-full bg-primary px-5 py-2 text-primary-foreground hover:bg-primary/85")}>
                <StarIcon className="size-6 flex-none fill-transparent transition-[fill,rotate,scale] duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover/wl:scale-115 group-hover/wl:rotate-[72deg] group-hover/wl:fill-current motion-reduce:transition-none" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[16px] leading-[21px] font-bold">{t("Star it on GitHub", "Thả star trên GitHub")}</span>
                  <span className="block text-[13px] leading-[18px] opacity-75">{t("Costs nothing, makes my day", "Không tốn đồng nào, vui cả ngày")}</span>
                </span>
              </a>
              <SiteLink to="sponsor/" {...feel("heart")} onClick={() => { onDone(); onClose() }} className={cn(BUTTON, "foil-ring wl-foil rounded-full p-[3px]")}>
                <span className="foil-in flex min-h-[54px] w-full items-center gap-3.5 rounded-full bg-card px-[17px] py-1.5">
                  <svg viewBox="0 0 24 24" className="foil-heart size-6 flex-none text-[#e8477f]" aria-hidden="true"><path fill="currentColor" d={HEART} /></svg>
                  <span className="min-w-0">
                    <span className="block text-[16px] leading-[21px] font-bold">{t("Sponsor vnlogos", "Tài trợ vnlogos")}</span>
                    <span className="block text-[13px] leading-[18px] text-muted-foreground">{t("Your logo goes on this page", "Logo của bạn lên trang này")}</span>
                  </span>
                </span>
              </SiteLink>
            </div>

            <DialogClose {...feel(starred ? "thanks" : "sad")}
              className="mx-auto mt-1.5 flex min-h-11 items-center rounded-full px-4 text-[14px] font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              {starred ? t("On to the logos", "Vào xem logo thôi") : t("Maybe later, show me the logos", "Để sau, cho mình xem logo đã")}
            </DialogClose>
          </div>

          <DialogClose aria-label={t("Close", "Đóng")} className="absolute top-2 right-2 z-20 grid size-11 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
            <XIcon className="size-[18px]" aria-hidden="true" />
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
