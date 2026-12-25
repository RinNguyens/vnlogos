// A line icon in a library grid (/icons/ and the province pages): the tile of ./tiles.tsx with the
// icon's name under it, since a line icon has no dialog to show it, and a copy button in its corner.
// Kept lean, there are hundreds on a page: the look is in styles/logo.css, and the size picked in
// the side tray is one CSS variable on the grid, so changing it draws no tile again.
import type { CSSProperties } from "react"
import { CopyIcon } from "lucide-react"
import { copySvg } from "@/components/logo/parts"
import { tileSvg } from "@/components/logo/svg"
import { SiteLink } from "@/components/site/site-link"
import { fileText } from "@/lib/actions"
import { maskVar, type Line } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { TILE_SIZE } from "./tiles"

/** A tile opens the icon's page; its corner button copies the SVG. */
function LineTile({ l }: { l: Line }) {
  const t = useT()
  return (
    <div className="lg-tile" id={`li-${l.id}`}>
      <SiteLink to={`icons/${l.id}/`} title={`${l.name}${l.place ? ` · ${l.place}` : ""} · ${l.oldProvince}`}>
        <i className="mask-art" style={maskVar(`/logos/${l.logo.file}`)} aria-hidden="true" />
        <span>{l.name}</span>
      </SiteLink>
      <button type="button" className="lg-copy" title={t("Copy SVG", "Chép SVG")} aria-label={t(`Copy the ${l.name} SVG`, `Chép SVG ${l.name}`)}
        onClick={() => copySvg(t, l.name, fileText(`/logos/${l.logo.file}`).then(tileSvg), `line:${l.id}`)}>
        <CopyIcon aria-hidden="true" />
      </button>
    </div>
  )
}

/** The grid: the library's, with columns a little wider for the names. */
export function LineGrid({ list, size = TILE_SIZE }: { list: Line[]; size?: number }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5" style={{ "--line": `${size}px` } as CSSProperties}>
      {list.map((l) => <LineTile key={l.id} l={l} />)}
    </div>
  )
}
