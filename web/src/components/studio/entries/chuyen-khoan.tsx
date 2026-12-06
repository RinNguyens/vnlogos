import { ChuyenKhoan } from "@/bits/chuyen-khoan"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { amount: 249000, memo: "DH2027 TET", width: 380, accent: "#0b7a5c", _qr: true }

// A stand-in for the QR code: three finder squares and seeded noise. It does not scan.
function FakeQr() {
  const n = 21
  let a = 7
  const cells: string[] = []
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    a = (a * 1103515245 + 12345) >>> 0
    const corner = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
    if (!corner && (a >>> 16) % 5 < 2) cells.push(`M${x} ${y}h1v1h-1z`)
  }
  const eye = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
  return (
    <svg viewBox="0 0 21 21" role="img" aria-label="QR" shapeRendering="crispEdges" style={{ width: "100%", height: "100%" }}>
      <path fill="#14110e" fillRule="evenodd" d={eye(0, 0) + eye(14, 0) + eye(0, 14) + cells.join("")} />
    </svg>
  )
}

const body: Body = {
  origin: ["Paying by bank transfer is how most online orders in Vietnam are settled: the shop shows an account number, an amount and a memo, and the buyer copies each into the banking app or scans a QR code. A wrong memo means the order cannot be matched, so the copy buttons matter.", "Mua hàng online ở Việt Nam phần lớn là chuyển khoản: shop đưa số tài khoản, số tiền và nội dung, người mua chép từng dòng sang app ngân hàng hoặc quét mã QR. Gõ sai nội dung là đơn không khớp, nên mấy nút chép mới là thứ quan trọng nhất."],
  defaults,
  controls: [
    { k: "amount", type: "range", min: 10000, max: 2000000, step: 1000, unit: " đ", label: ["Amount", "Số tiền"] },
    { k: "memo", type: "text", label: ["Memo", "Nội dung"] },
    { k: "width", type: "range", min: 260, max: 460, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "accent", type: "color", label: ["Accent", "Màu nhấn"], options: ["#0b7a5c", "#1552b8", "#b3261e", "#6b3fa0"] },
    { k: "_qr", type: "check", label: ["With a QR code", "Có mã QR"] },
  ],
  Demo: ({ v, small }) => small ? (
    <ChuyenKhoan bank="Ngân hàng Mẫu" account="000020272027" holder="Nguyen Van A" width={236} accent={str(v.accent)} style={{ fontSize: 11 }} />
  ) : (
    <ChuyenKhoan bank="Ngân hàng Mẫu" account="000020272027" holder="Nguyen Van A" amount={num(v.amount)} memo={str(v.memo)} width={num(v.width)} accent={str(v.accent)}>
      {v._qr ? <FakeQr /> : undefined}
    </ChuyenKhoan>
  ),
  usage: (v) => code("ChuyenKhoan", "chuyen-khoan", tag("ChuyenKhoan", v, defaults, ["amount", "memo"], ['bank="Ngân hàng Mẫu"', 'account="000020272027"', 'holder="Nguyen Van A"'], v._qr ? '<img src="/qr.png" alt="Mã QR chuyển khoản" />' : undefined)),
  props: [
    ["bank", "string", "", "Name of the bank.", "Tên ngân hàng."],
    ["account", "string", "", "Account number. Shown in groups of four, copied without spaces.", "Số tài khoản. Hiện theo nhóm bốn số, khi chép thì bỏ dấu cách."],
    ["holder", "string", "", "Account holder, as the bank prints it.", "Tên chủ tài khoản, viết như ngân hàng in."],
    ["amount", "number", "", "Amount in đồng. Leave it out for any amount.", "Số tiền tính bằng đồng. Bỏ trống nếu chuyển bao nhiêu cũng được."],
    ["memo", "string", "", "The memo the payer must type.", "Nội dung chuyển khoản người trả phải ghi."],
    ["children", "ReactNode", "", "The QR code. Leave it out for a card without one.", "Mã QR. Bỏ trống thì thẻ không có ô mã."],
    ["width", "number", "380", "Width in px. Under about 360 the QR moves on top.", "Bề ngang tính bằng px. Dưới khoảng 360 thì mã QR nằm lên trên."],
    ["accent", "string", '"#0b7a5c"', "Colour of the header, the amount and the copied state.", "Màu phần đầu thẻ, số tiền và trạng thái đã chép."],
    ["paper", "string", '"#fffdf8"', "Card background.", "Màu nền thẻ."],
    ["ink", "string", '"#1d1a16"', "Text colour.", "Màu chữ."],
    ["locale", '"vi" | "en"', '"vi"', "Language of the labels.", "Ngôn ngữ của các nhãn."],
    ["onCopy", "(text, field) => void", "", "Called with what was copied and from which field.", "Được gọi kèm nội dung vừa chép và tên dòng."],
  ],
}
export default body
