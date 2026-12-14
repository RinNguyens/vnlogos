// The lì xì card, as on vnlogos.com/lucky-money/: a red and gold Tết card (1080 × 1920, phone size)
// framed with the 16 free Tết line icons, with a VietQR transfer code to the person's own account.
// They send it into a Zalo chat, or save it. The layout is the website's own (web/src/lib/lixi.ts).
// Not here from the website: the 7 × 14 cm envelope insert and printing.
import { useEffect, useMemo, useState } from "react"
import { Button, Icon, Input, Page, useSnackbar } from "zmp-ui"
import { AMOUNTS, DEFAULT_LIXI, GOLD, GREETINGS, SIZES, dong, lixiSvg, type LixiArt, type LixiOpts } from "@web/lixi.ts"
import { tintIcon } from "@web/stand.ts"
import { NOTE_MAX, accountOk, vietqr } from "@/lib/vietqr"
import { BankPicker, Chips, Privacy, Section, TextField, Toggle } from "../components/parts"
import { bankById, dataUri, frameIcons } from "../lib/banks"
import { measure, savePicture, sendPicture, svgPng } from "../lib/card"
import { load, save } from "../lib/store"

const KEY = "vnlogos-li-xi-v1"
const SAMPLE = { account: "0123456789", holder: "NGUYEN VAN A" }
const { w: W, h: H } = SIZES.phone

function initial(): LixiOpts {
  const o = load<LixiOpts>(KEY, DEFAULT_LIXI)
  return { ...o, bank: bankById.has(o.bank) ? o.bank : DEFAULT_LIXI.bank }
}

export default function LixiPage() {
  const { openSnackbar } = useSnackbar()
  const [o, setO] = useState<LixiOpts>(initial)
  const [art, setArt] = useState<LixiArt | null>(null)
  const [busy, setBusy] = useState<"" | "send" | "save">("")
  const set = <K extends keyof LixiOpts>(k: K, v: LixiOpts[K]) => setO((prev) => ({ ...prev, [k]: v }))
  useEffect(() => save(KEY, o), [o])

  // The pictures: the bank's logo and the Tết line icons in gold.
  const bank = bankById.get(o.bank)!
  useEffect(() => {
    let live = true
    Promise.all([
      dataUri(bank.url).then((uri) => ({ uri, ratio: bank.ratio })).catch(() => null),
      frameIcons("tet").then((list) => list.map((s) => tintIcon(s, GOLD))),
    ]).then(([logo, icons]) => { if (live) setArt({ bankName: bank.name, logo, icons }) })
    return () => { live = false }
  }, [bank])

  const real = accountOk(o.account)
  const shown: LixiOpts = real ? o : { ...o, account: SAMPLE.account, holder: o.holder || SAMPLE.holder }
  const qr = vietqr({ bank: o.bank, account: shown.account, amount: o.amount, note: o.note }) ?? ""
  const svg = useMemo(() => (art ? lixiSvg("phone", shown, art, qr, { sample: "MẪU · nhập số tài khoản" }, measure, !real) : ""), [art, JSON.stringify(shown), qr, real])

  const send = async () => {
    setBusy("send")
    try {
      const r = await sendPicture(await svgPng(svg, W))
      if (r === "saved") openSnackbar({ type: "info", duration: 6000, text: "Đã lưu thiệp vào thư viện ảnh. Mở cuộc trò chuyện, bấm nút ảnh và chọn thiệp để gửi." })
      else if (r === "sent") openSnackbar({ type: "success", text: "Đã gửi thiệp lì xì." })
      else if (r === "unknown") openSnackbar({ duration: 6000, text: "Nếu khung chia sẻ không có thiệp, bấm “Lưu ảnh vào máy” rồi gửi ảnh từ cuộc trò chuyện." })
    } catch {
      openSnackbar({ type: "error", text: "Chưa gửi được thiệp. Thử lưu ảnh rồi gửi từ thư viện ảnh." })
    } finally {
      setBusy("")
    }
  }
  const saveCard = async () => {
    setBusy("save")
    try {
      await savePicture(await svgPng(svg, W))
      openSnackbar({ type: "success", text: "Đã lưu thiệp vào thư viện ảnh." })
    } catch {
      openSnackbar({ type: "error", text: "Chưa lưu được ảnh. Kiểm tra quyền lưu ảnh của Zalo rồi thử lại." })
    } finally {
      setBusy("")
    }
  }

  return (
    <Page className="page">
      <header className="intro">
        <p className="eyebrow">Tết Đinh Mùi · 6/2/2027</p>
        <h1>Thiệp lì xì có mã QR chuyển khoản</h1>
        <p className="muted">Đưa tài khoản của bạn lên tấm thiệp đỏ vàng viền line icon Tết, rồi gửi cho người thân, bạn bè qua Zalo. App ngân hàng nào cũng quét được.</p>
      </header>

      <div className="preview">
        <div className="card lixi" style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={`Thiệp lì xì ${bank.name}`}
          dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="actions">
        {!real && <p className="muted small">Nhập số tài khoản để gửi hoặc lưu thiệp.</p>}
        <Button fullWidth loading={busy === "send"} disabled={!real || !svg || Boolean(busy)} prefixIcon={<Icon icon="zi-share-solid" />} onClick={send}>Gửi thiệp qua Zalo</Button>
        <Button fullWidth variant="tertiary" loading={busy === "save"} disabled={!real || !svg || Boolean(busy)} prefixIcon={<Icon icon="zi-download" />} onClick={saveCard}>Lưu ảnh vào máy</Button>
      </div>

      <Section title="Ngân hàng">
        <BankPicker value={o.bank} onChange={(id) => set("bank", id)} />
      </Section>
      <Section title="Tài khoản nhận lì xì">
        <TextField label="Số tài khoản" inputMode="numeric" autoComplete="off" value={o.account} maxLength={24} placeholder="0123456789"
          onChange={(e) => set("account", e.target.value)} status={o.account && !real ? "error" : undefined}
          errorText={o.account && !real ? "Từ 4 đến 19 chữ số hoặc chữ cái." : undefined} className="mono" />
        <TextField label="Tên chủ tài khoản, như ngân hàng hiện" autoComplete="off" value={o.holder} maxLength={50} placeholder="NGUYEN VAN A"
          onChange={(e) => set("holder", e.target.value)} className="upper" />
      </Section>
      <Section title="Trên thiệp">
        <div className="field">
          <span className="label">Lời chúc</span>
          <Chips<string> label="Lời chúc Tết" value={o.greeting} onChange={(v) => set("greeting", v)} options={GREETINGS.map((g) => [g, g])} />
          <Input value={o.greeting} maxLength={48} placeholder={GREETINGS[0]} onChange={(e) => set("greeting", e.target.value)} aria-label="Lời chúc" />
        </div>
        <div className="field">
          <span className="label">Số tiền cố định, đồng (không bắt buộc)</span>
          <Chips<number> label="Chọn nhanh số tiền" value={o.amount} onChange={(v) => set("amount", v)} options={[[0, "Người gửi tự nhập"], ...AMOUNTS.map((a): [number, string] => [a, dong(a)])]} />
          <Input inputMode="numeric" value={o.amount ? o.amount.toLocaleString("vi-VN") : ""} placeholder="Hoặc nhập số khác" aria-label="Số tiền"
            onChange={(e) => set("amount", Math.min(999_999_999, Number(e.target.value.replace(/\D/g, "")) || 0))} className="mono" />
        </div>
        <TextField label="Nội dung chuyển khoản" value={o.note} maxLength={NOTE_MAX + 10} placeholder="Li xi Tet" onChange={(e) => set("note", e.target.value)} />
        <TextField label="Gửi (không bắt buộc)" value={o.to} maxLength={40} placeholder="vd. Ông bà nội" onChange={(e) => set("to", e.target.value)} />
        <TextField label="Từ (không bắt buộc)" value={o.from} maxLength={40} placeholder="vd. Bé Na" onChange={(e) => set("from", e.target.value)} />
        <Toggle label="Ghi nhỏ vnlogos.com ở góc" checked={o.credit} onChange={(v) => set("credit", v)} />
      </Section>

      <Section title="Quét thử trước khi gửi">
        <ol className="steps">
          <li>Mở app ngân hàng của bạn và quét thiệp trên màn hình.</li>
          <li>Xem app hiện đúng ngân hàng, số tài khoản và tên chủ tài khoản.</li>
          <li>Gửi thiệp vào cuộc trò chuyện, hoặc lưu ảnh để gửi sau.</li>
        </ol>
      </Section>
      <Privacy what="thiệp" />
      <p className="fine">Viền là 16 line icon Tết miễn phí của vnlogos. Tên và logo ngân hàng thuộc về ngân hàng: chỉ dùng logo ngân hàng của bạn, cho tài khoản của bạn.</p>
    </Page>
  )
}
