// The picture of the signed-in person, in the site's top bar and on /account/: the Winkfold avatar or the
// photo they chose under Settings, or their initials. Winkfold (https://winkfold.dev, MIT) draws its avatars
// in the browser; each pack is a file of its own, loaded only for someone who picked from it or is choosing.
import { useEffect, useState, type ComponentType } from "react"
import { initials, type Me } from "@/lib/account"
import { cn } from "@/lib/utils"

type DrawProps = { avatar: string; size?: number | string; shape?: "circle"; motion?: "auto" | "hover"; className?: string; "aria-hidden"?: boolean }
type Pack = { Draw: ComponentType<DrawProps>; list: readonly { id: string; name: string }[] }

/** The packs, in the order Settings shows them. The Worker takes the same names (WINKFOLD in worker/account.js). */
const LOAD = {
  doodles: () => import("@winkfold/avatars/doodles").then((m): Pack => ({ Draw: m.DoodlesAvatar, list: m.DOODLES_AVATARS })),
  blocks: () => import("@winkfold/avatars/blocks").then((m): Pack => ({ Draw: m.BlocksAvatar, list: m.BLOCKS_AVATARS })),
  profiles: () => import("@winkfold/avatars/profiles").then((m): Pack => ({ Draw: m.ProfilesAvatar, list: m.PROFILES_AVATARS })),
  bloom: () => import("@winkfold/avatars/bloom").then((m): Pack => ({ Draw: m.BloomAvatar, list: m.BLOOM_AVATARS })),
  stamps: () => import("@winkfold/avatars/stamps").then((m): Pack => ({ Draw: m.StampsAvatar, list: m.STAMPS_AVATARS })),
  pixels: () => import("@winkfold/avatars/pixels").then((m): Pack => ({ Draw: m.PixelsAvatar, list: m.PIXELS_AVATARS })),
  blots: () => import("@winkfold/avatars/blots").then((m): Pack => ({ Draw: m.BlotsAvatar, list: m.BLOTS_AVATARS })),
  bauhaus: () => import("@winkfold/avatars/bauhaus").then((m): Pack => ({ Draw: m.BauhausAvatar, list: m.BAUHAUS_AVATARS })),
}
export type PackName = keyof typeof LOAD
export const PACKS = Object.keys(LOAD) as PackName[]
/** The pack of "doodles/winking", or null when the site has no such pack. */
export const packOf = (id: string) => PACKS.find((p) => id.startsWith(`${p}/`)) ?? null

const loaded: Partial<Record<PackName, Pack>> = {}

/** A pack once it is here: null while it loads (or for no pack), "failed" when it could not be loaded. */
export function usePack(name: PackName | null): Pack | "failed" | null {
  const [, again] = useState(0)
  const [failed, setFailed] = useState<PackName | null>(null)
  useEffect(() => {
    if (!name || loaded[name]) return
    let here = true
    LOAD[name]().then((p) => { loaded[name] = p; if (here) again((n) => n + 1) }, () => { if (here) setFailed(name) })
    return () => { here = false }
  }, [name])
  if (!name) return null
  return loaded[name] ?? (failed === name ? "failed" : null)
}

/** Decorative: the name always stands next to it, or labels the button it is in. `className` sizes it and styles the initials. */
export function AccountPicture({ user, className }: { user: NonNullable<Me["user"]>; className?: string }) {
  const a = user.avatar ?? null
  const name = a?.kind === "winkfold" ? packOf(a.id) : null
  const pack = usePack(name)
  const [broken, setBroken] = useState("")
  const base = "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full"

  if (a?.kind === "photo" && broken !== a.src) {
    return <img src={a.src} alt="" width={384} height={384} onError={() => setBroken(a.src)} className={cn(base, className, "bg-muted object-cover")} />
  }
  if (a?.kind === "winkfold" && name && pack !== "failed") {
    if (!pack) return <span aria-hidden="true" className={cn(base, className, "bg-muted")} />
    if (pack.list.some((x) => x.id === a.id)) {
      return <span aria-hidden="true" className={cn(base, className, "bg-muted")}><pack.Draw avatar={a.id} size="100%" shape="circle" motion="hover" aria-hidden /></span>
    }
  }
  return <span aria-hidden="true" className={cn(base, className)}>{initials(user.name, user.email)}</span>
}
