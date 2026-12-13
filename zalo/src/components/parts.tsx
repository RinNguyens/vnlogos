// Small pieces both screens share: the bank picker, a labelled field, a row of chips.
// The bank picker follows web/src/components/site/bank-picker.tsx (logo buttons and a search box),
// in a ZaUI sheet so it fits a phone.
import { useMemo, useState, type ReactNode } from "react"
import { Icon, Input, Sheet, Switch } from "zmp-ui"
import type { InputProps } from "zmp-ui/input"
import { bankById, banks, fold } from "../lib/banks"

export function BankPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState("")
  const bank = bankById.get(value)!
  const shown = useMemo(() => {
    const f = fold(q).trim()
    return f ? banks.filter((b) => fold(`${b.id} ${b.name}`).includes(f)) : banks
  }, [q])
  return (
    <>
      <button type="button" className="bank-current" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="bank-logo"><img src={bank.url} alt="" /></span>
        <span className="bank-name">{bank.name}</span>
        <span className="bank-change">Đổi <Icon icon="zi-chevron-right" size={18} /></span>
      </button>
      <Sheet visible={open} onClose={() => setOpen(false)} autoHeight mask handler swipeToClose title="Chọn ngân hàng">
        <div className="sheet-body">
          <Input.Search value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm ngân hàng…" aria-label="Tìm ngân hàng" />
          <ul className="bank-grid" aria-label="Ngân hàng">
            {shown.map((b) => (
              <li key={b.id}>
                <button type="button" aria-pressed={b.id === value} title={b.name}
                  onClick={() => { onChange(b.id); setOpen(false); setQ("") }}>
                  <img src={b.url} alt={b.name} loading="lazy" />
                  {b.id === value && <Icon icon="zi-check-circle-solid" size={16} className="bank-tick" />}
                </button>
              </li>
            ))}
            {!shown.length && <li className="muted">Không có ngân hàng “{q}”.</li>}
          </ul>
        </div>
      </Sheet>
    </>
  )
}

/** A ZaUI input whose label is also its accessible name (ZaUI draws the label as a plain div). */
export function TextField(props: InputProps & { label: string }) {
  return <Input {...props} aria-label={props.label} />
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  )
}

export function Chips<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(([v, text]) => (
        <button key={String(v)} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>
      ))}
    </div>
  )
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <div className="toggle"><Switch label={label} checked={checked} onChange={(e) => onChange(e.target.checked)} /></div>
}

/** Tells the person that what they type stays on the phone, as the website does. */
export function Privacy({ what }: { what: string }) {
  return (
    <p className="privacy">
      <Icon icon="zi-shield-solid" size={16} />
      <span>Những gì bạn nhập không rời khỏi điện thoại. Mini App chỉ nhớ lại trên máy này để lần sau {what} vẫn còn đây.</span>
    </p>
  )
}
