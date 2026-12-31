// The account in the site's top bar: a round sign-in icon, which opens a dialog with the providers the
// Worker has set up, or the signed-in person's picture (their initials until they choose one) with a small menu. Nothing shows until /api/me
// answers, and nothing at all while no provider is set up. Any page can open the dialog with openSignIn().
import { LibraryIcon, LogOutIcon, StarIcon, UserRoundIcon } from "lucide-react"
import { AccountPicture } from "@/components/site/avatar"
import { SiteLink } from "@/components/site/site-link"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { GitHubIcon } from "@/components/site/header"
import { Orbits } from "@/components/site/heritage-motion"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { signInHref, signOut, takeSigninResult, useMe, type Provider } from "@/lib/account"
import { REPO } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { markStarAsked } from "@/lib/star-nudge"
import { cn } from "@/lib/utils"

const OPEN = "vn:signin"
/** Opens the sign-in dialog from anywhere on the page (the cart, the order page). */
export const openSignIn = () => window.dispatchEvent(new Event(OPEN))

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  )
}

export function SignInDialog({ open, onOpenChange, providers }: { open: boolean; onOpenChange: (v: boolean) => void; providers: Provider[] }) {
  const t = useT()
  const [going, setGoing] = useState<Provider | null>(null)
  // Unticked until the person ticks it: GitHub only stars the repo for someone who asked to.
  const [star, setStar] = useState(false)
  const go = (p: Provider) => { setGoing(p); location.assign(signInHref(p, star)) }
  const label: Record<Provider, string> = { google: t("Continue with Google", "Tiếp tục với Google"), github: t("Continue with GitHub", "Tiếp tục với GitHub") }
  return (
    <Dialog open={open} onOpenChange={(v) => { if (!going) onOpenChange(v) }}>
      <DialogContent className="isolate overflow-hidden sm:max-w-[420px]">
        <Orbits fast={Boolean(going)} />
        <DialogTitle className="text-[20px] tracking-tight">{t("Sign in to vnlogos", "Đăng nhập vnlogos")}</DialogTitle>
        <DialogDescription className="text-[14px] leading-relaxed">
          {t("Keep the Heritage packs you buy in one place and download them again on any device. No password: sign in with an account you already have.",
            "Giữ các bộ Di sản đã mua ở một chỗ, tải lại trên máy nào cũng được. Không cần mật khẩu: đăng nhập bằng tài khoản bạn đã có.")}
        </DialogDescription>
        <div className="mt-2 grid gap-2.5">
          {providers.map((p) => (
            <button key={p} type="button" disabled={Boolean(going)} onClick={() => go(p)}
              className={cn("ds-press flex h-11 items-center justify-center gap-2.5 rounded-xl border bg-card/90 text-[14.5px] font-medium backdrop-blur hover:border-gold disabled:opacity-60", going === p && "border-gold")}>
              {p === "google" ? <GoogleIcon className="size-[18px]" /> : <GitHubIcon className="size-[18px]" />}
              {going === p ? t("Opening…", "Đang mở…") : label[p]}
            </button>
          ))}
          {providers.includes("github") && (
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl px-1 py-1 text-[13px] leading-snug">
              <input type="checkbox" checked={star} disabled={Boolean(going)} onChange={(e) => setStar(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-[var(--gold)]" />
              <span>
                <span className="inline-flex items-center gap-1 font-medium"><StarIcon className="size-3.5 text-gold" aria-hidden="true" />{t("Also star vnlogos on GitHub", "Star vnlogos trên GitHub luôn")}</span>
                <span className="mt-0.5 block text-[12px] text-muted-foreground">
                  {t("With GitHub only. GitHub asks for one more permission (public repositories) to give the star; vnlogos uses it once and keeps no token.",
                    "Chỉ khi đăng nhập bằng GitHub. GitHub sẽ xin thêm một quyền (repo công khai) để bấm sao; vnlogos dùng một lần rồi bỏ, không giữ mã truy cập.")}
                </span>
              </span>
            </label>
          )}
        </div>
        <p className="text-[12.5px] leading-relaxed text-muted-foreground">
          {t("vnlogos keeps your name and verified email, nothing else from the account. Buying without signing in still works.",
            "vnlogos chỉ giữ tên và email đã xác minh của tài khoản. Không đăng nhập vẫn mua được như cũ.")}{" "}
          <a href="/privacy/#accounts" className="underline underline-offset-2">{t("Privacy", "Quyền riêng tư")}</a>
        </p>
      </DialogContent>
    </Dialog>
  )
}

export function AccountButton() {
  const t = useT()
  const me = useMe()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const { signin: r, star } = takeSigninResult()
    if (r === "ok") {
      if (star) markStarAsked()
      if (star === "ok") toast(t("Signed in, and starred on GitHub. Thank you!", "Đã đăng nhập và star trên GitHub. Cảm ơn bạn!"))
      else if (star === "fail") toast(t("Signed in. The GitHub star didn't go through: you can give it on the repo.", "Đã đăng nhập. Chưa star được trên GitHub: bạn có thể bấm sao ở repo."),
        { action: { label: t("Open GitHub", "Mở GitHub"), onClick: () => window.open(REPO, "_blank", "noopener") } })
      else toast(t("Signed in", "Đã đăng nhập"))
    } else if (r === "fail") toast(t("Couldn't sign in. Try again.", "Chưa đăng nhập được. Thử lại nhé."))
    const show = () => setOpen(true)
    window.addEventListener(OPEN, show)
    return () => window.removeEventListener(OPEN, show)
  }, [])
  useEffect(() => {
    if (!menu) return
    const away = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setMenu(false) }
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", away)
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", away) }
  }, [menu])

  if (!me || (!me.user && !me.providers.length)) return null
  if (!me.user) {
    return (
      <>
        {/* A round icon in the slot the initials take once signed in, drawn like the theme button; its name
            stays for screen readers and as a tooltip. The after: box makes the tap target 44px. */}
        <button type="button" onClick={() => setOpen(true)} aria-label={t("Sign in", "Đăng nhập")} title={t("Sign in", "Đăng nhập")}
          className="ds-press relative inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors after:absolute after:-inset-1 hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <UserRoundIcon className="size-[18px]" aria-hidden="true" />
        </button>
        <SignInDialog open={open} onOpenChange={setOpen} providers={me.providers} />
      </>
    )
  }
  const u = me.user
  return (
    <div ref={box} className="relative flex">
      <button type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-haspopup="true"
        aria-label={t(`Account: ${u.name || u.email}`, `Tài khoản: ${u.name || u.email}`)}
        className="ds-press inline-flex size-9 items-center justify-center rounded-full ring-2 ring-transparent hover:ring-gold/40">
        <AccountPicture user={u} className="size-9 bg-gold font-mono text-[12px] font-bold text-background" />
      </button>
      {menu && (
        <div className="ds-pop absolute top-11 right-0 z-50 w-64 rounded-xl border bg-popover p-1.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/.5)]">
          <div className="px-2.5 py-2">
            <p className="truncate text-[14px] font-semibold">{u.name || u.email}</p>
            {u.email && <p className="truncate text-[12.5px] text-muted-foreground">{u.email}</p>}
            <p className="mt-1.5 flex gap-1.5">
              {u.identities.map((i) => (
                <span key={i.provider} className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">
                  {i.provider === "google" ? <GoogleIcon className="size-3" /> : <GitHubIcon className="size-3" />}{i.provider === "google" ? "Google" : i.login || "GitHub"}
                </span>
              ))}
            </p>
          </div>
          <div className="my-1 border-t" />
          <SiteLink to="account/" onClick={() => setMenu(false)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13.5px] hover:bg-accent">
            <LibraryIcon className="size-4 text-muted-foreground" aria-hidden="true" />{t("Library and orders", "Thư viện và đơn hàng")}
          </SiteLink>
          <button type="button" onClick={() => { setMenu(false); void signOut().then(() => toast(t("Signed out", "Đã đăng xuất"))) }}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13.5px] hover:bg-accent">
            <LogOutIcon className="size-4 text-muted-foreground" aria-hidden="true" />{t("Sign out", "Đăng xuất")}
          </button>
        </div>
      )}
    </div>
  )
}
