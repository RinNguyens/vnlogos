// The body of a group page (/category/<slug>/ and /tech/category/<slug>/), in the library's layout:
// the logo size and the groups down the side, the group's tiles beside them. Here every group is
// a page of its own, so the rows of the groups tray are links and the open one is this page.
import { useState, type ReactNode } from "react"
import { SiteLink } from "@/components/site/site-link"
import { useT } from "@/lib/i18n"
import { GROUP_COUNT, GROUP_ROW, GroupsTray, LibraryShell, SizeTray, TILE_SIZE } from "./tiles"

export type GroupLink = { to: string; label: string; n: number; current?: boolean }

/** `all` is the way back to the whole catalogue, first in the list; `children` draws the tiles at the size picked. */
export function CategoryShell({ label, all, groups, children }: { label: string; all: GroupLink; groups: GroupLink[]; children: (size: number) => ReactNode }) {
  const t = useT()
  const [size, setSize] = useState(TILE_SIZE)
  return (
    <LibraryShell sideLabel={t("Categories", "Nhóm")} side={<>
      <SizeTray size={size} onSize={setSize} />
      <GroupsTray title={t("Categories", "Nhóm")}>
        {[all, ...groups].map((g) => (
          <SiteLink key={g.to} to={g.to} className={GROUP_ROW} aria-current={g.current ? "page" : undefined}>
            <span>{g.label}</span><span className={GROUP_COUNT}>{g.n}</span>
          </SiteLink>
        ))}
      </GroupsTray>
    </>}>
      <section aria-label={label}>{children(size)}</section>
    </LibraryShell>
  )
}

/** The note under a group's tiles: whose the logos are, and how to ask for a change. */
export const GROUP_NOTE = "mt-10 max-w-[48em] px-1 text-[12.5px] text-muted-foreground [&_a]:text-secondary-foreground [&_a]:underline [&_a]:underline-offset-3"
