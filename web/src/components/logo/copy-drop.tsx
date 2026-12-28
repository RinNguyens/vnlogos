// What a copy shows in the terminal it came from: the logo hops off the button, arcs across the window
// and lands in a small tray that says it was copied (logo.css, .cpd). It takes the place of the toast there.
import { useLayoutEffect, useRef } from "react"
import type { Entry } from "@/components/site/logo-card"
import { useT } from "@/lib/i18n"
import { flagFile } from "@/lib/flag-file"
import { logoFile, techUrl } from "@/lib/tech-file"

/** The logo that falls: its file, the name on the tray, and the ground it stands on (white if none). */
export type DropArt = { src: string; name?: string; ground?: string }

export function dropArt({ kind, e }: Entry): DropArt {
  if (kind === "tech") return { src: techUrl(e), name: e.name }
  if (kind === "flag") return { src: flagFile(e, "square"), name: e.name }
  if (kind === "line") return { src: logoFile(e.logo.file), name: e.name }
  if (kind === "dish") return { src: `/logos/${e.logos.icon.file}`, name: e.name, ground: e.background }
  if (kind === "brand") return { src: `/thumbs/brands/${e.id}.png`, name: e.name, ground: e.background }
  return { src: `/logos/${(e.logos.round ?? e.logos.color ?? e.logos.mono)?.file}`, name: e.name }
}

/**
 * `on` counts the copies (0 when there is none to show), so a second click starts it over. The button is
 * on the window's title bar, or under the window (`below`). Under reduced motion the tray only appears.
 */
export function CopyDrop({ on, art, below }: { on: number; art: DropArt; below?: boolean }) {
  return (
    <span className="cpd font-sans" role="status">
      {on > 0 && <Drop key={on} art={art} below={below} />}
    </span>
  )
}

function Drop({ art, below }: { art: DropArt; below?: boolean }) {
  const t = useT()
  const fly = useRef<HTMLSpanElement>(null)
  const slot = useRef<HTMLSpanElement>(null)
  // The tray is as wide as the name, so where the logo lands is measured before it shows.
  useLayoutEffect(() => {
    const s = slot.current!, tray = s.parentElement!
    fly.current!.style.setProperty("--x", `${tray.offsetLeft + s.offsetLeft + s.offsetWidth / 2}px`)
    fly.current!.style.setProperty("--y", `${tray.offsetTop + s.offsetTop + s.offsetHeight / 2}px`)
  }, [])
  const img = <img src={art.src} alt="" style={{ background: art.ground ?? "#ffffff" }} className={art.ground ? undefined : "is-plain"} />
  return (
    <>
      <span className="cpd-tray">
        <span ref={slot} className="cpd-slot">{img}</span>
        <span className="truncate">{t("Copied", "Đã chép")}{art.name && ` ${art.name}`}</span>
      </span>
      <span ref={fly} className={below ? "cpd-fly is-below" : "cpd-fly"} aria-hidden="true"><span>{img}</span></span>
    </>
  )
}
