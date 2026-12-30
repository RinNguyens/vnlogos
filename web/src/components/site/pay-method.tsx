// How to pay: the choice between VietQR and Polar on /heritage/pay/, /sponsor/pay/ and the order page.
// Polar can be picked only for the kinds of order the Worker has it set up for (worker/polar.js); until
// then its option is there but closed. A tray with the picked one white, as every switch of the site.
import { CreditCardIcon, QrCodeIcon } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useLang, useT } from "@/lib/i18n"
import { payMethods } from "@/lib/order-api"
import { cn } from "@/lib/utils"

export type PayMethod = "qr" | "polar"

/** Whether this kind can be paid on Polar; null until the Worker has answered. */
export function usePolar(kind: "heritage" | "sponsor") {
  const [on, setOn] = useState<boolean | null>(null)
  useEffect(() => { payMethods().then((m) => setOn(m.polar[kind]), () => setOn(false)) }, [kind])
  return on
}

/**
 * The way to pay, until the buyer picks one: the bank QR on the Vietnamese pages, Polar on the others,
 * since only a Vietnamese bank app can read the QR. The QR as well where Polar is not open.
 */
export function usePayMethod(polar: boolean | null) {
  const lang = useLang()
  const [picked, pick] = useState<PayMethod | null>(null)
  const method: PayMethod = polar === false ? "qr" : (picked ?? (lang === "vi" ? "qr" : "polar"))
  return [method, pick] as const
}

export function PayMethodPicker({ value, onChange, polar, className }: {
  value: PayMethod; onChange: (m: PayMethod) => void; polar: boolean | null; className?: string
}) {
  const t = useT()
  const id = useId()
  const options = [
    { id: "qr" as const, icon: QrCodeIcon, label: t("Bank QR", "Quét mã QR"), note: t("Any Vietnamese bank app", "App ngân hàng Việt Nam"), off: false },
    { id: "polar" as const, icon: CreditCardIcon, label: "Polar", note: polar === false ? t("Not open yet", "Chưa mở") : t("International cards", "Thẻ quốc tế"), off: !polar },
  ]
  return (
    <div className={cn("grid gap-2", className)}>
      <span id={`${id}-l`} className="text-[13.5px] font-semibold">{t("Pay with", "Phương thức thanh toán")}</span>
      <RadioGroup value={value} onValueChange={(v) => onChange(v as PayMethod)} aria-labelledby={`${id}-l`} className="grid-cols-2 gap-1 rounded-[22px] bg-muted p-1.5">
        {options.map((o) => (
          <label key={o.id} htmlFor={`${id}-${o.id}`}
            className={cn("flex min-w-0 items-start gap-2.5 rounded-[17px] p-3 transition-colors",
              value === o.id && "bg-card", o.off ? "cursor-not-allowed opacity-60" : cn("cursor-pointer", value !== o.id && "hover:bg-accent"))}>
            <RadioGroupItem id={`${id}-${o.id}`} value={o.id} disabled={o.off} className="mt-0.5 border-muted-foreground/60" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2 text-[14px] leading-tight font-semibold">{o.label}<o.icon className="size-4 shrink-0 text-muted-foreground max-sm:hidden" aria-hidden="true" /></span>
              <span className="mt-1 block text-[12.5px] leading-snug text-muted-foreground">{o.note}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  )
}

/** What happens next with the picked method, in the pay forms. */
export function PayMethodNote({ method }: { method: PayMethod }) {
  const t = useT()
  return (
    <p key={method} className="ds-fade text-[13px] leading-relaxed text-muted-foreground" aria-live="polite">
      {method === "qr"
        ? t("Next you get a VietQR code with the amount and the note filled in. Rin confirms the transfer by hand, usually within a few hours (8am–10pm, Vietnam time).",
          "Bước sau là mã VietQR đã điền sẵn số tiền và nội dung. Rin xác nhận khoản chuyển bằng tay, thường trong vài giờ (8h–22h).")
        : t("Next you go to Polar's payment page. Tax may be added there, depending on your country. The order is confirmed as soon as the payment goes through.",
          "Bước sau là trang thanh toán của Polar. Tuỳ quốc gia, Polar có thể cộng thêm thuế. Trả xong là đơn được xác nhận ngay.")}
    </p>
  )
}
