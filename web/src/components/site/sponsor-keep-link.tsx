// The order's manage link (/sponsor/done/?code=…&t=…, or /commission/pay/ for a hand-drawn set) with a copy
// button. No email carries it (worker/sponsor.js), so the pay and done pages show it for the buyer to keep.
import { CheckIcon, CopyIcon } from "lucide-react"
import { useState } from "react"
import { copyText } from "@/lib/actions"
import { href, useLang, useT } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** `path` is the page the link opens (the sponsor card's by default; /commission/pay/ for a hand-drawn set). */
export function KeepLink({ code, token, note, className, path = "sponsor/done/" }: { code: string; token: string; note?: React.ReactNode; className?: string; path?: string }) {
  const t = useT()
  const lang = useLang()
  const [done, setDone] = useState(false)
  const link = `${location.origin}${href(lang, path)}?code=${code}&t=${token}`
  async function copy() {
    if (!(await copyText(link, t("Link copied", "Đã chép link"), t("Couldn't copy. Select the link instead.", "Không chép được. Hãy bôi đen link để chép.")))) return
    setDone(true)
    setTimeout(() => setDone(false), 1600)
  }
  return (
    <div className={cn("grid gap-2 rounded-xl border border-dashed p-3 text-[13px]", className)}>
      <p className="text-muted-foreground">
        {note ?? t("This link is the key to your card: save it to edit the card or pick your logo later. No email is sent with it.",
          "Link này là chìa khoá của thẻ: lưu lại để sửa thẻ hoặc chọn logo sau. Không có email nào gửi kèm link này.")}
      </p>
      <div className="flex min-w-0 items-center gap-2">
        <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} aria-label={t("Manage link", "Link quản lý")}
          className="h-9 min-w-0 flex-1 rounded-lg border bg-muted/40 px-2.5 font-mono text-[12px] text-muted-foreground outline-none focus-visible:border-gold" />
        <button type="button" onClick={copy}
          className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 font-medium transition-colors hover:border-gold">
          {done ? <CheckIcon className="size-4 text-gold" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
          {done ? t("Copied", "Đã chép") : t("Copy link", "Chép link")}
        </button>
      </div>
    </div>
  )
}
