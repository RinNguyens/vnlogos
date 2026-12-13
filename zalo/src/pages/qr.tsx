// The shop QR stand, as on vnlogos.com/qr/: pick a bank, type the account and the shop name, and
// get an A6 stand (1050 × 1480) with the bank's logo and a VietQR code any bank app scans. The
// layout is the website's own (web/src/lib/stand.ts), the QR text the package's (vnlogos/vietqr).
// Not here from the website: reading an uploaded QR, SVG download and printing (a phone saves the
// picture, then prints it from the photo library or at a copy shop).
import { useEffect, useMemo, useState } from "react"
import { Button, Icon, Input, Page, useSnackbar } from "zmp-ui"
import { DEFAULT_STAND, H, TET_GOLD, W, standSvg, tintIcon, type Ink, type Look, type StandArt, type StandLang, type StandOpts } from "@web/stand.ts"
import { NOTE_MAX, accountOk, vietqr } from "@/lib/vietqr"
import { BankPicker, Chips, Privacy, Section, TextField, Toggle } from "../components/parts"
import { bankById, dataUri, frameIcons, provinces } from "../lib/banks"
import { measure, savePicture, svgPng } from "../lib/card"
import { load, save } from "../lib/store"

const KEY = "vnlogos-qr-v1"
/** Shown before a real account is typed; the card says MẪU across the code. */
const SAMPLE = { account: "0123456789", holder: "NGUYEN VAN A", shop: "Quán Cà Phê Mộc" }
const WORDS = { scan: "Quét mã để chuyển khoản", scanEn: "Scan with any banking app to pay", any: "Mọi app ngân hàng đều quét được", sample: "MẪU · nhập số tài khoản" }

function initial(): StandOpts {
  const o = load<StandOpts>(KEY, DEFAULT_STAND)
  return { ...o, bank: bankById.has(o.bank) ? o.bank : DEFAULT_STAND.bank, raw: "", logo: true }
}

export default function QrPage() {
  const { openSnackbar } = useSnackbar()
  const [o, setO] = useState<StandOpts>(initial)
  const [art, setArt] = useState<StandArt | null>(null)
  const [busy, setBusy] = useState(false)
  const set = <K extends keyof StandOpts>(k: K, v: StandOpts[K]) => setO((prev) => ({ ...prev, [k]: v }))
  useEffect(() => save(KEY, o), [o])

  // The pictures: the bank's logo, and the frame's line icons in the frame's colour.
  const bank = bankById.get(o.bank)!
  const iconColor = o.look === "tet" ? TET_GOLD : o.ink === "bank" ? bank.color : "#111111"
  useEffect(() => {
    let live = true
    Promise.all([
      dataUri(bank.url).then((uri) => ({ uri, ratio: bank.ratio })).catch(() => null),
      o.look === "clean" ? Promise.resolve([]) : frameIcons(o.look === "tet" ? "tet" : o.province).then((list) => list.map((s) => tintIcon(s, iconColor))),
    ]).then(([logo, icons]) => {
      if (live) setArt({ bankName: bank.name, bankColor: bank.color, logo, icons, provinceName: provinces.find((p) => p.id === o.province)?.name ?? "" })
    })
    return () => { live = false }
  }, [bank, o.look, o.province, iconColor])

  const real = accountOk(o.account)
  const shown: StandOpts = real ? o : { ...o, account: SAMPLE.account, holder: o.holder || SAMPLE.holder, shop: o.shop || SAMPLE.shop }
  const qr = vietqr({ bank: o.bank, account: shown.account, amount: o.amount, note: o.note }) ?? ""
  const svg = useMemo(() => (art ? standSvg(shown, art, qr, WORDS, measure, !real) : ""), [art, JSON.stringify(shown), qr, real])

  const saveStand = async () => {
    setBusy(true)
    try {
      await savePicture(await svgPng(svg, W * 2))
      openSnackbar({ type: "success", text: "Đã lưu bảng QR vào thư viện ảnh. In khổ A6 (10,5 × 14,8 cm) là vừa." })
    } catch {
      openSnackbar({ type: "error", text: "Chưa lưu được ảnh. Kiểm tra quyền lưu ảnh của Zalo rồi thử lại." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Page className="page">
      <header className="intro">
        <p className="eyebrow">Cho quán, tiệm và gánh hàng</p>
        <h1>Bảng QR chuyển khoản cho quán</h1>
        <p className="muted">Chọn ngân hàng, nhập số tài khoản, rồi lưu tấm bảng khách quét bằng app ngân hàng nào cũng được.</p>
      </header>

      <div className="preview">
        <div className="card stand" style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={`Bảng QR ${bank.name}`}
          dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="actions">
        {!real && <p className="muted small">Nhập số tài khoản để lưu ảnh.</p>}
        <Button fullWidth loading={busy} disabled={!real || !svg} prefixIcon={<Icon icon="zi-download" />} onClick={saveStand}>Lưu ảnh bảng QR</Button>
      </div>

      <Section title="Ngân hàng">
        <BankPicker value={o.bank} onChange={(id) => set("bank", id)} />
      </Section>
      <Section title="Tài khoản">
        <TextField label="Số tài khoản" inputMode="numeric" autoComplete="off" value={o.account} maxLength={24} placeholder="0123456789"
          onChange={(e) => set("account", e.target.value)} status={o.account && !real ? "error" : undefined}
          errorText={o.account && !real ? "Từ 4 đến 19 chữ số hoặc chữ cái." : undefined} className="mono" />
        <TextField label="Tên chủ tài khoản, như ngân hàng hiện" autoComplete="off" value={o.holder} maxLength={50} placeholder="NGUYEN VAN A"
          onChange={(e) => set("holder", e.target.value)} className="upper" />
      </Section>
      <Section title="Trên bảng">
        <TextField label="Tên quán" value={o.shop} maxLength={40} placeholder={SAMPLE.shop} onChange={(e) => set("shop", e.target.value)} />
        <TextField label="Số tiền cố định, đồng (không bắt buộc)" inputMode="numeric" value={o.amount ? o.amount.toLocaleString("vi-VN") : ""} placeholder="Khách tự nhập"
          onChange={(e) => set("amount", Math.min(999_999_999, Number(e.target.value.replace(/\D/g, "")) || 0))} className="mono" />
        <TextField label="Nội dung chuyển khoản (không bắt buộc)" value={o.note} maxLength={NOTE_MAX + 10} placeholder="vd. Ca phe" onChange={(e) => set("note", e.target.value)} />
        <div className="field">
          <span className="label">Chữ trên bảng</span>
          <Chips<StandLang> label="Ngôn ngữ trên bảng" value={o.lang} onChange={(v) => set("lang", v)} options={[["vi", "Tiếng Việt"], ["both", "+ English"]]} />
        </div>
      </Section>
      <Section title="Kiểu">
        <div className="field">
          <span className="label">Mẫu</span>
          <Chips<Look> label="Mẫu" value={o.look} onChange={(v) => set("look", v)} options={[["clean", "Gọn"], ["province", "Viền tỉnh"], ["tet", "Tết"]]} />
        </div>
        {o.look !== "tet" && (
          <div className="field">
            <span className="label">Màu</span>
            <Chips<Ink> label="Màu" value={o.ink} onChange={(v) => set("ink", v)} options={[["bank", "Màu ngân hàng"], ["black", "Đen"]]} />
          </div>
        )}
        {o.look === "province" && (
          <label className="field">
            <span className="label">Tỉnh cho viền</span>
            <select className="select" value={o.province} onChange={(e) => set("province", e.target.value)}>
              {provinces.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
        )}
        <Toggle label="Ghi nhỏ vnlogos.com ở góc" checked={o.credit} onChange={(v) => set("credit", v)} />
      </Section>

      <Section title="Quét thử trước khi in">
        <ol className="steps">
          <li>Mở app ngân hàng của bạn và quét bảng trên màn hình.</li>
          <li>Xem app hiện đúng ngân hàng, số tài khoản và tên chủ tài khoản.</li>
          <li>Lưu ảnh, in khổ A6 và đặt ở chỗ khách trả tiền. Tiệm photo in 4 tấm trên A4 chỉ vài nghìn đồng.</li>
        </ol>
      </Section>
      <Privacy what="bảng" />
      <p className="fine">Mã là mã VietQR chuyển khoản chuẩn. Tên và logo ngân hàng thuộc về ngân hàng: chỉ dùng logo ngân hàng của bạn, cho tài khoản của bạn.</p>
    </Page>
  )
}
