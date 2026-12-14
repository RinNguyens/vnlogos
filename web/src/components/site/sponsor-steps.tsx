// The three steps of buying a sponsor card, shown on /sponsor/pay/ and /sponsor/done/.
import { useT } from "@/lib/i18n"

export function Steps({ at }: { at: 1 | 2 | 3 }) {
  const t = useT()
  const steps = [t("Code", "Lấy mã"), t("Transfer", "Chuyển khoản"), t("Your card", "Thông tin thẻ")]
  return (
    <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
      {steps.map((s, i) => (
        <li key={s} aria-current={i + 1 === at ? "step" : undefined} className={i + 1 === at ? "font-semibold text-foreground" : "text-muted-foreground"}>
          <span className="mr-1.5 font-mono">{i + 1 < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  )
}
