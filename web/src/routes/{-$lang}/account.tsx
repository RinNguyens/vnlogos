// /account/: the signed-in buyer's account. Library: every Di sản pack they own, at the tier it was
// bought at, each zip a click away (the session is the key). Orders: every order in the account, with
// its link. Settings: the providers they sign in with, signing out, and deleting the account. Orders made before signing in
// with the same verified email can be brought in from here. Prerendered empty and noindex; it fills in
// the browser from /api/me and /api/account/library (worker/auth.js, worker/account.js).
import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, DownloadIcon, LoaderIcon, LogOutIcon, TrashIcon } from "lucide-react"
import { useState, type ReactNode } from "react"
import { toast } from "sonner"
import { GoogleIcon, openSignIn } from "@/components/site/account"
import { GitHubIcon } from "@/components/site/header"
import { CARD, FOCUS, PAGE, PILL, PILL_INK, PageTop, TRAY, WELL } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { TIERS, coverSrc, editionById, tierName, vnd } from "@/content/heritage"
import { claimByEmail, deleteAccount, initials, libraryZip, signOut, useLibrary, useMe, type AccountOrder } from "@/lib/account"
import { useLang, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/account")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "account/", noindex: true,
      title: vi ? "Tài khoản · vnlogos" : "Your account · vnlogos",
      description: vi ? "Các bộ Di sản bạn đã mua và đơn hàng của bạn trên vnlogos." : "The Heritage packs you bought and your orders on vnlogos.",
    })
  },
  component: Account,
})

type Tab = "library" | "orders" | "settings"
const when = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "medium" })

function Account() {
  const t = useT()
  const me = useMe()
  const lib = useLibrary()
  const [tab, setTab] = useState<Tab>("library")

  if (!me || (me.user && !lib)) {
    return <Shell><PageTop title={t("Your account", "Tài khoản")} lead={<p className="flex items-center gap-2"><LoaderIcon className="size-4 animate-spin" aria-hidden="true" />{t("Loading…", "Đang tải…")}</p>} /></Shell>
  }
  if (!me.user || !lib) {
    return (
      <Shell>
        <PageTop title={t("Your account", "Tài khoản")}
          lead={me.providers.length
            ? t("Sign in to see the Heritage packs you bought and download them again, on any device.", "Đăng nhập để xem các bộ Di sản đã mua và tải lại, trên máy nào cũng được.")
            : t("Accounts aren't open yet. Your order links still open everything you bought.", "Tài khoản chưa mở. Link đơn hàng của bạn vẫn mở được mọi thứ đã mua.")}
          actions={me.providers.length > 0 && (
            <button type="button" onClick={openSignIn} className={cn(PILL_INK, "ds-press ds-shine")}>
              {t("Sign in", "Đăng nhập")} <ArrowRightIcon aria-hidden="true" />
            </button>
          )} />
      </Shell>
    )
  }

  const u = me.user
  const tabs: [Tab, ReactNode][] = [
    ["library", <>{t("Library", "Thư viện")} <span className="text-[12.5px] tabular-nums opacity-70">{lib.packs.length}</span></>],
    ["orders", <>{t("Orders", "Đơn hàng")} <span className="text-[12.5px] tabular-nums opacity-70">{lib.orders.length}</span></>],
    ["settings", t("Settings", "Cài đặt")],
  ]
  return (
    <Shell>
      <header className="ds-rise flex items-center gap-4 pt-[42px]">
        <span aria-hidden="true" className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-[20px] font-bold text-primary-foreground">{initials(u.name, u.email)}</span>
        <div className="min-w-0">
          <h1 className="text-[clamp(26px,3.6vw,46px)] leading-[1.08] font-bold tracking-[-1px] [overflow-wrap:anywhere]">{u.name || u.email}</h1>
          <p className="mt-1 text-[15px] text-muted-foreground [overflow-wrap:anywhere]">{u.email}</p>
        </div>
      </header>

      <div role="tablist" aria-label={t("Account", "Tài khoản")} className="mt-7 flex w-fit max-w-full flex-wrap gap-0.5 rounded-[26px] bg-muted p-1">
        {tabs.map(([k, label]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)}
            className={cn("h-11 rounded-full px-[18px] text-[14.5px] font-semibold transition-colors max-[400px]:px-3", FOCUS, tab === k ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground")}>
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-4">
        {tab === "library" && <LibraryTab />}
        {tab === "orders" && <OrdersTab orders={lib.orders} />}
        {tab === "settings" && <SettingsTab />}
      </div>
    </Shell>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={cn(PAGE, "min-h-[70vh]")}>
      {children}
    </main>
  )
}

function LibraryTab() {
  const t = useT()
  const lang = useLang()
  const lib = useLibrary()!
  const [busy, setBusy] = useState(false)
  const all = lib.all ? TIERS.find((x) => x.id === lib.all) : null
  return (
    <div className={cn(TRAY, "grid gap-2")}>
      {lib.unclaimed > 0 && (
        <div className={cn(CARD, "ds-fade flex flex-wrap items-center gap-3 p-4 pl-5 text-[14.5px]")}>
          <span className="min-w-0 flex-1">
            {t(`${lib.unclaimed} paid ${lib.unclaimed === 1 ? "order was" : "orders were"} made with this email before you signed in. Keep them here?`,
              `Có ${lib.unclaimed} đơn đã trả tiền đặt bằng email này trước khi bạn đăng nhập. Thêm vào tài khoản?`)}
          </span>
          <button type="button" disabled={busy} onClick={() => { setBusy(true); claimByEmail().then((r) => toast(t(`${r.claimed} added`, `Đã thêm ${r.claimed} đơn`)), () => toast(t("Couldn't add them. Try again.", "Chưa thêm được. Thử lại nhé."))).finally(() => setBusy(false)) }}
            className={cn(PILL_INK, "ds-press")}>
            {busy && <LoaderIcon className="size-3.5 animate-spin" aria-hidden="true" />}{t("Add them", "Thêm vào")}
          </button>
        </div>
      )}
      {all && <p className="px-4 py-2 text-[14.5px] text-muted-foreground">{t(`${tierName(lang, all)}: every province, those still to come too.`, `Gói ${tierName(lang, all)}: mọi tỉnh, kể cả các tỉnh ra sau.`)}</p>}
      {lib.packs.length === 0 ? (
        <div className={cn(CARD, "px-6 py-14 text-center")}>
          <p className="text-[22px] font-bold tracking-[-.5px]">{t("No packs yet", "Chưa có bộ nào")}</p>
          <p className="mx-auto mt-1.5 max-w-[34em] text-[15px] text-muted-foreground">{t("Packs show up here once Rin confirms the transfer.", "Bộ sẽ hiện ở đây khi Rin xác nhận khoản chuyển.")}</p>
          <SiteLink to="heritage/" className={cn(PILL_INK, "ds-press mt-5")}>
            {t("See the provinces", "Xem các tỉnh")} <ArrowRightIcon className="size-4" aria-hidden="true" />
          </SiteLink>
        </div>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {lib.packs.map((p, i) => {
            const e = editionById.get(p.id)
            const tier = TIERS.find((x) => x.id === p.tier)
            return (
              <li key={p.id} className={cn(CARD, "ds-rise flex flex-col overflow-hidden")} style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
                <SiteLink to={`heritage/${p.id}/`} className={cn("block rounded-[27px] p-2 pb-0", FOCUS)}>
                  {e && <img src={coverSrc(e)} alt="" width={670} height={670} loading="lazy" className="aspect-square w-full rounded-[19px] bg-well" />}
                </SiteLink>
                <div className="flex flex-1 flex-col gap-1 p-5 pt-4">
                  <span className="text-[13px] text-muted-foreground">{tier ? tierName(lang, tier) : p.tier} · v{p.version}</span>
                  <h3 lang="vi" className="mb-4 text-[20px] leading-tight font-bold tracking-[-.4px]">{p.name}</h3>
                  <a href={libraryZip(p.id)} download className={cn(PILL, "ds-press mt-auto")}>
                    <DownloadIcon className="size-4" aria-hidden="true" />{t("Download zip", "Tải zip")}
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function OrdersTab({ orders }: { orders: AccountOrder[] }) {
  const t = useT()
  const lang = useLang()
  if (!orders.length) return <div className={TRAY}><p className={cn(CARD, "px-6 py-14 text-center text-[15px] text-muted-foreground")}>{t("No orders in this account yet.", "Chưa có đơn nào trong tài khoản.")}</p></div>
  const what = (o: AccountOrder) => {
    if (o.kind === "heritage") {
      const items = o.items ?? []
      const tier = TIERS.find((x) => x.id === items[0]?.tier)
      return items.length && items[0].edition ? items.map((i) => i.name ?? i.edition).join(", ") : t(`Every province · ${tier ? tierName(lang, tier) : ""}`, `Mọi tỉnh · gói ${tier ? tierName(lang, tier) : ""}`)
    }
    return o.kind === "sponsor" ? t("Sponsor card", "Thẻ tài trợ") : t("Hand-drawn set", "Bộ vẽ riêng")
  }
  return (
    <ul className={cn(TRAY, "grid gap-1")}>
      {orders.map((o) => (
        <li key={o.code} className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-1 rounded-[20px] bg-card py-2 pr-2 pl-5 first:rounded-t-[27px] last:rounded-b-[27px]">
          <span className="font-mono text-[13px] font-semibold">{o.code}</span>
          <span lang="vi" className="min-w-0 flex-[1_1_220px] truncate text-[14px]">{what(o)}</span>
          <span className="text-[13px] text-muted-foreground">{when(o.created, lang)}</span>
          <span className="text-[14px] font-semibold tabular-nums">{vnd(o.amount)}</span>
          <span className={cn("rounded-full px-3 py-1 text-[12.5px] font-semibold", o.status === "paid" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
            {o.status === "paid" ? t("Paid", "Đã trả") : t("Waiting", "Chờ chuyển khoản")}
          </span>
          <a href={`${lang === "vi" ? "/vi" : ""}${o.link}`} className={cn(PILL, "ml-auto sm:ml-0")}>{t("Open", "Mở")}</a>
        </li>
      ))}
    </ul>
  )
}

function SettingsTab() {
  const t = useT()
  const me = useMe()
  const u = me?.user
  if (!u) return null
  return (
    <div className={cn(TRAY, "grid gap-2 lg:grid-cols-2")}>
      <section className={cn(CARD, "p-6 sm:p-7 lg:row-span-2")}>
        <h2 className="text-[17px] font-bold tracking-[-.3px]">{t("Signs in with", "Đăng nhập bằng")}</h2>
        <ul className="mt-3 grid gap-2">
          {u.identities.map((i) => (
            <li key={i.provider} className={cn(WELL, "flex items-center gap-3 px-4 py-3.5 text-[14.5px]")}>
              {i.provider === "google" ? <GoogleIcon className="size-5" /> : <GitHubIcon className="size-5" />}
              <span className="font-semibold">{i.provider === "google" ? "Google" : "GitHub"}</span>
              <span className="min-w-0 truncate text-muted-foreground">{i.login || i.email}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13.5px] leading-5 text-muted-foreground">{t("Signing in with the other one, with the same verified email, adds it here.", "Đăng nhập bằng bên còn lại, cùng email đã xác minh, là nó tự thêm vào đây.")}</p>
      </section>
      <section className={cn(CARD, "p-6 sm:p-7")}>
        <button type="button" onClick={() => void signOut().then(() => toast(t("Signed out", "Đã đăng xuất")))}
          className={cn(PILL, "ds-press")}>
          <LogOutIcon className="size-4" aria-hidden="true" />{t("Sign out on this device", "Đăng xuất trên máy này")}
        </button>
      </section>
      <DeleteAccount />
    </div>
  )
}

function DeleteAccount() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const go = () => {
    setBusy(true)
    deleteAccount().then(() => { setOpen(false); toast(t("Account deleted", "Đã xoá tài khoản")) }, () => toast(t("Couldn't delete it. Try again.", "Chưa xoá được. Thử lại nhé."))).finally(() => setBusy(false))
  }
  return (
    <section className={cn(CARD, "p-6 sm:p-7")}>
      <h2 className="text-[17px] font-bold tracking-[-.3px]">{t("Delete the account", "Xoá tài khoản")}</h2>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {t("Removes your name, email and sign-ins from vnlogos. Your orders stay with Rin's books and still open from their links; they just aren't in an account any more.",
          "Xoá tên, email và các cách đăng nhập của bạn khỏi vnlogos. Đơn hàng vẫn được giữ trong sổ của Rin và vẫn mở được bằng link của đơn, chỉ không còn nằm trong tài khoản nào.")}
      </p>
      <button type="button" onClick={() => setOpen(true)} className={cn(PILL, "ds-press mt-4 bg-destructive/10 text-destructive hover:bg-destructive/15")}>
        <TrashIcon className="size-4" aria-hidden="true" />{t("Delete my account", "Xoá tài khoản của tôi")}
      </button>
      <Dialog open={open} onOpenChange={(v) => { if (!busy) setOpen(v) }}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogTitle>{t("Delete your account?", "Xoá tài khoản?")}</DialogTitle>
          <DialogDescription className="text-[14px] leading-relaxed">
            {t("This can't be undone. Save the links of the orders you want to download again before you go: the Orders tab has them.",
              "Không hoàn tác được. Hãy lưu link của các đơn muốn tải lại trước khi xoá: tab Đơn hàng có đủ.")}
          </DialogDescription>
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" disabled={busy} onClick={() => setOpen(false)} className={PILL}>{t("Keep it", "Giữ lại")}</button>
            <button type="button" disabled={busy} onClick={go} className={cn(PILL_INK, "bg-vermilion-deep text-white hover:bg-vermilion-deep/85")}>
              {busy && <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />}{t("Delete", "Xoá")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
