// The body of a group page (/category/<slug>/ and /tech/category/<slug>/), in the library's layout:
// the search row first (the page's title small in its corner, a search of this group, colour or
// black and white, the count), then the logo size and the groups down the side and the group's
// tiles beside them, with the page's description as small print under the tiles. Here every group
// is a page of its own, so the rows of the groups tray are links and the open one is this page; the
// three collections and Web3 stand first and the groups follow from A to Z, as on the catalogue.
// The sponsors' logos stay in sight here too (./sponsor-shelf.tsx).
import { useMemo, useRef, useState, type ReactNode } from "react"
import type { Entry } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { byLabel, fold } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { useMissedSearch } from "@/lib/missed-search"
import { CollectionRows, TAB_PATH, WEB3, type Top } from "./catalog"
import { hasModal, openLogo } from "./modal-store"
import { SponsorShelf, SponsorStrip } from "./sponsor-shelf"
import { GROUP_COUNT, GROUP_ROW, GroupsTray, LIB_NOTE, LibraryShell, Pills, SearchField, SizeTray, TILE_SIZE } from "./tiles"

export type GroupLink = { to: string; label: string; n: number; current?: boolean }
/** What the tiles are drawn with: the size and colour picked, and `keep`, which leaves the logos the search matches. */
export type GroupView = { size: number; mono: boolean; keep: <T extends Entry>(list: T[]) => T[] }

/** What the search of a group matches: the logo's name, its id and its other names. */
const hay = (x: Entry) => fold([x.e.id, x.e.name, ...("aliases" in x.e ? x.e.aliases : [])].join(" "))

/**
 * `title` is the page's h1 and `intro` its description; `here` the collection the group belongs to
 * (none for a brand group, which holds Vietnamese and international brands); `entries` every logo
 * of the group, for the search and the count; `note` the line about whose the logos are;
 * `children` draws the tiles.
 */
export function CategoryShell({ title, intro, here, groups, entries, note, children }: {
  title: string; intro: string; here?: Top; groups: GroupLink[]; entries: Entry[]; note?: ReactNode; children: (view: GroupView) => ReactNode
}) {
  const t = useT()
  const lang = useLang()
  const [size, setSize] = useState(TILE_SIZE)
  const [mono, setMono] = useState(false)
  const [q, setQ] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const view = useMemo((): GroupView => {
    const terms = fold(q).trim().split(/\s+/).filter(Boolean)
    return { size, mono, keep: (list) => (terms.length ? list.filter((x) => { const h = hay(x); return terms.every((w) => h.includes(w)) }) : list) }
  }, [q, size, mono])
  const found = view.keep(entries)
  const n = found.length
  useMissedSearch(q, Boolean(q.trim()) && n === 0)
  /** Enter in the search opens the first logo found. */
  const openFirst = () => {
    const first = found.at(0)
    if (first && hasModal(first)) openLogo(first, { from: input.current })
  }
  return (
    <LibraryShell
      title={title} sideLabel={t("Categories", "Nhóm")}
      pinned={<SponsorStrip />}
      bar={<>
        <SearchField inputRef={input} value={q} onChange={setQ} onEnter={openFirst} placeholder={t(`Search ${entries.length} logos…`, `Tìm trong ${entries.length} logo…`)} className="flex-[1_1_220px] min-[861px]:max-w-[460px]" />
        <Pills label={t("Logo colour", "Màu logo")} value={mono ? "mono" : "color"} onChange={(k) => setMono(k === "mono")} options={[["color", t("Color", "Màu gốc")], ["mono", t("Mono", "Đen trắng")]]} className="min-[861px]:ml-2" />
        <span aria-live="polite" className="ml-auto pr-1 pl-4 text-[13px] font-medium whitespace-nowrap text-muted-foreground tabular-nums">{n === 1 ? t("1 logo", "1 logo") : t(`${n} logos`, `${n} logo`)}</span>
      </>}
      side={<>
        <SizeTray size={size} onSize={setSize} />
        <SponsorShelf />
        <GroupsTray title={t("Categories", "Nhóm")}>
          <CollectionRows here={here} />
          {byLabel(lang, groups, (g) => g.label).map((g) => (
            <SiteLink key={g.to} to={g.to} className={GROUP_ROW} title={g.label} aria-current={g.current ? "page" : undefined}>
              <span>{g.label}</span><span className={GROUP_COUNT}>{g.n}</span>
            </SiteLink>
          ))}
        </GroupsTray>
      </>}
    >
      <section aria-label={title}>
        {children(view)}
        {n === 0 && (
          <div className="rounded-[24px] bg-muted px-5 py-[72px] text-center">
            <p className="text-lg font-semibold">{t("No logo matches that yet.", "Chưa có logo nào khớp.")}</p>
            <p className="mt-1.5 text-[15px] text-muted-foreground">
              <SiteLink to={`${TAB_PATH[here === WEB3 ? "tech" : here ?? "vn"]}?q=${encodeURIComponent(q.trim())}`} className="font-semibold text-foreground underline underline-offset-3">{t("Search every category", "Tìm ở mọi danh mục")}</SiteLink>
            </p>
          </div>
        )}
        {/* What the page is, and whose the logos are: small print under the tiles, as on the design. */}
        <div className="mt-[18px] flex flex-col gap-2">
          <p className={LIB_NOTE}>{intro}</p>
          {note && <p className={LIB_NOTE}>{note}</p>}
        </div>
      </section>
    </LibraryShell>
  )
}

/** The note under a group's tiles: whose the logos are, and how to ask for a change. */
export const GROUP_NOTE = LIB_NOTE
