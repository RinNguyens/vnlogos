// ChuyenKhoan: a bank-transfer card. Bank, account number, holder, amount and memo, each with a copy button that says it copied, and a slot for your QR code.
// From vnlogos Studio (https://vnlogos.com/studio/chuyen-khoan/). MIT.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/** 1250000 → "1.250.000 đ", the way Vietnamese banks print money. */
export const formatVnd = (n: number, unit = "đ") => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ${unit}`
/** "000012345678" → "0000 1234 5678": groups of four are easier to read aloud and to check. */
export const groupAccount = (s: string) => s.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ")

const WORDS = {
  vi: { account: "Số tài khoản", holder: "Chủ tài khoản", amount: "Số tiền", memo: "Nội dung", copy: "Chép", copied: "Đã chép", scan: "Quét mã để chuyển" },
  en: { account: "Account number", holder: "Account holder", amount: "Amount", memo: "Memo", copy: "Copy", copied: "Copied", scan: "Scan to transfer" },
}

const css = `
.vnl-chuyen-khoan-copy { display: inline-flex; align-items: center; gap: .35em; flex: none; padding: .32em .6em; border: 1px solid color-mix(in srgb, currentColor 22%, transparent); border-radius: 999px; background: none; color: inherit; font-family: inherit; font-size: .72em; font-weight: 600; line-height: 1; cursor: pointer; transition: background .15s, border-color .15s, color .15s; }
.vnl-chuyen-khoan-copy:hover { background: color-mix(in srgb, currentColor 8%, transparent); }
.vnl-chuyen-khoan-copy[data-done] { border-color: var(--vnl-ck-accent); background: var(--vnl-ck-accent); color: #fff; }
.vnl-chuyen-khoan-copy svg { width: 1.05em; height: 1.05em; }
.vnl-chuyen-khoan-copy[data-done] path:last-child { stroke-dasharray: 16; stroke-dashoffset: 16; animation: vnl-chuyen-khoan-tick .28s ease-out .05s forwards; }
@keyframes vnl-chuyen-khoan-tick { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .vnl-chuyen-khoan-copy, .vnl-chuyen-khoan-copy[data-done] path:last-child { transition: none; animation: none; stroke-dashoffset: 0; } }
`

export type ChuyenKhoanProps = {
  /** Name of the bank. */
  bank: string
  /** Account number. Spaces are ignored; it is shown in groups of four and copied without them. */
  account: string
  /** Account holder, as the bank prints it. */
  holder: string
  /** Amount in đồng. Leave it out for a transfer of any amount. */
  amount?: number
  /** The memo the payer must type (nội dung chuyển khoản). */
  memo?: string
  /** The QR code: an <img>, an <svg>, a canvas. Leave it out for a card without one. */
  children?: ReactNode
  /** Width in px. Under about 360 the QR sits on top instead of to the side. */
  width?: number
  /** Colour of the bank badge, the amount and the "copied" state. */
  accent?: string
  /** Card background. */
  paper?: string
  /** Text colour. */
  ink?: string
  /** Language of the labels. */
  locale?: "vi" | "en"
  /** Called with what was copied and which field it came from. */
  onCopy?: (text: string, field: "account" | "amount" | "memo") => void
  className?: string
  style?: CSSProperties
}

export function ChuyenKhoan({ bank, account, holder, amount, memo, children, width = 380, accent = "#0b7a5c", paper = "#fffdf8", ink = "#1d1a16", locale = "vi", onCopy, className, style }: ChuyenKhoanProps) {
  const [done, setDone] = useState<string | null>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const w = WORDS[locale]

  const copy = (text: string, field: "account" | "amount" | "memo") => {
    const shown = () => { setDone(field); onCopy?.(text, field); clearTimeout(timer.current); timer.current = window.setTimeout(() => setDone(null), 1600) }
    // The clipboard API needs a secure page; the old textarea trick still works everywhere else.
    const old = () => {
      const t = document.createElement("textarea")
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0"
      document.body.appendChild(t); t.select()
      try { document.execCommand("copy") } catch { /* nothing more to try */ }
      t.remove(); shown()
    }
    if ("clipboard" in navigator) navigator.clipboard.writeText(text).then(shown, old)
    else old()
  }

  const button = (text: string, field: "account" | "amount" | "memo", what: string) => (
    <button type="button" className="vnl-chuyen-khoan-copy" data-done={done === field || undefined} onClick={() => copy(text, field)} aria-label={`${w.copy}: ${what}`}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {done === field ? <path d="M3 8.5 6.5 12 13 4.5" /> : <><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5v-1a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1" /></>}
      </svg>
      {done === field ? w.copied : w.copy}
    </button>
  )
  const label: CSSProperties = { fontSize: ".72em", opacity: 0.6, letterSpacing: ".02em" }
  const row: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: ".55em 0", borderTop: `1px dashed color-mix(in srgb, ${ink} 16%, transparent)` }
  const clip: CSSProperties = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
  const stacked = width < 360
  const initials = bank.split(/\s+/).filter(Boolean).slice(-2).map((p) => p[0]).join("").toUpperCase()

  return (
    <div className={className} style={{ "--vnl-ck-accent": accent, position: "relative", width, maxWidth: "100%", boxSizing: "border-box", borderRadius: 16, overflow: "hidden", background: paper, color: ink, fontFamily: "system-ui, sans-serif", fontSize: Math.max(12, Math.min(15, width / 24)), lineHeight: 1.35, textAlign: "left", boxShadow: "0 1px 0 rgb(0 0 0 / .06), 0 14px 30px -18px rgb(0 0 0 / .5)", ...style } as CSSProperties}>
      <style href="vnl-chuyen-khoan" precedence="default">{css}</style>
      {/* The header strip a banking app puts above the details: a badge and the bank's name. */}
      <div style={{ display: "flex", alignItems: "center", gap: ".7em", padding: ".8em 1.1em", background: accent, color: "#fff" }}>
        <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: "2.3em", height: "2.3em", flex: "none", borderRadius: "28%", background: "rgb(255 255 255 / .16)", boxShadow: "inset 0 0 0 1.5px rgb(255 255 255 / .55)", fontWeight: 800, fontSize: ".9em", letterSpacing: ".02em" }}>{initials}</span>
        <span style={{ fontWeight: 700, ...clip }}>{bank}</span>
      </div>
      <div style={{ display: "flex", flexDirection: stacked ? "column" : "row", alignItems: stacked ? "stretch" : "center", gap: "1em", padding: "1em 1.1em 1.1em" }}>
        {children !== undefined && (
          <div style={{ flex: "none", alignSelf: "center", textAlign: "center" }}>
            <div style={{ width: stacked ? Math.min(150, width * 0.5) : width * 0.33, aspectRatio: "1", padding: 6, boxSizing: "border-box", borderRadius: 10, background: "#fff", boxShadow: `inset 0 0 0 1.5px color-mix(in srgb, ${accent} 55%, transparent)`, display: "grid" }}>{children}</div>
            <div style={{ ...label, marginTop: ".5em" }}>{w.scan}</div>
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...row, borderTop: 0, paddingTop: 0 }}>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: "block", ...label }}>{w.account}</span>
              <span style={{ display: "block", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 700, fontSize: "1.22em", letterSpacing: ".02em", fontVariantNumeric: "tabular-nums", ...clip }}>{groupAccount(account)}</span>
            </span>
            {button(account.replace(/\s+/g, ""), "account", w.account)}
          </div>
          <div style={row}>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: "block", ...label }}>{w.holder}</span>
              <span style={{ display: "block", fontWeight: 600, textTransform: "uppercase", ...clip }}>{holder}</span>
            </span>
          </div>
          {amount !== undefined && (
            <div style={row}>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", ...label }}>{w.amount}</span>
                <span style={{ display: "block", fontWeight: 800, fontSize: "1.15em", color: accent, fontVariantNumeric: "tabular-nums" }}>{formatVnd(amount)}</span>
              </span>
              {button(String(Math.round(amount)), "amount", w.amount)}
            </div>
          )}
          {memo !== undefined && memo !== "" && (
            <div style={{ ...row, paddingBottom: 0 }}>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", ...label }}>{w.memo}</span>
                <span style={{ display: "block", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 600, ...clip }}>{memo}</span>
              </span>
              {button(memo, "memo", w.memo)}
            </div>
          )}
        </div>
      </div>
      <span role="status" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{done ? w.copied : ""}</span>
    </div>
  )
}
