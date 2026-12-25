// The buyer's name and email, asked on every page that sells by VietQR (sponsor cards, Di sản packs;
// /commission/ has its own form with the same two fields) before the QR is shown. The Worker keeps them on
// the order so the owner knows whose transfer it is (worker/orders.js, buyer()).
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useT } from "@/lib/i18n"

export type Buyer = { name: string; email: string }
export const NO_BUYER: Buyer = { name: "", email: "" }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The field that is wrong, checked the way the Worker checks it; null when both are fine. */
export const buyerProblem = (b: Buyer): "name" | "email" | null =>
  b.name.trim().length < 2 ? "name" : !EMAIL.test(b.email.trim()) ? "email" : null

export function BuyerFields({ id, value, onChange, invalid }: {
  id: string; value: Buyer; onChange: (b: Buyer) => void; invalid?: "name" | "email" | null
}) {
  const t = useT()
  const bad = (f: "name" | "email") => (invalid === f ? { "aria-invalid": true as const, "aria-describedby": `${id}-err` } : {})
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-name`} className="text-[13.5px] font-semibold">{t("Your name", "Tên của bạn")}</Label>
        <Input id={`${id}-name`} placeholder="Nguyễn Văn An" autoComplete="name" maxLength={80} className="h-11" value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })} {...bad("name")} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-email`} className="text-[13.5px] font-semibold">Email</Label>
        <Input id={`${id}-email`} placeholder={t("you@example.com", "ban@example.com")} type="email" inputMode="email" autoComplete="email" maxLength={120} className="h-11" value={value.email}
          onChange={(e) => onChange({ ...value, email: e.target.value })} {...bad("email")} />
      </div>
    </div>
  )
}

/** The words for a buyer field the page or the Worker found wrong. */
export function useBuyerMessage() {
  const t = useT()
  return (f: "name" | "email") => f === "name"
    ? t("Write your name, so Rin knows whose transfer it is.", "Hãy ghi tên của bạn, để Rin biết khoản chuyển khoản là của ai.")
    : t("That email doesn't look right.", "Email này chưa đúng.")
}
