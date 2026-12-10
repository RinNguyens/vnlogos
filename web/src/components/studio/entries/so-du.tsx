import { SoDu } from "@/bits/so-du"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { amount: 12500000, size: 34, currency: "đ", defaultHidden: false }

const body: Body = {
  origin: ["Every Vietnamese banking and wallet app opens on the balance with a small eye beside it, because people check their phones on buses, at the market and at the coffee table, with someone always looking over a shoulder. The same switch suits any figure a user may not want on screen: a salary, a revenue number, a phone number.", "App ngân hàng hay ví điện tử nào mở ra cũng là số dư với con mắt nhỏ bên cạnh, vì người ta xem điện thoại trên xe buýt, ngoài chợ, ở bàn cà phê, lúc nào cũng có người ngồi sát bên. Cái nút ấy hợp với mọi con số người dùng không muốn để lộ: lương, doanh thu, số điện thoại."],
  defaults,
  controls: [
    { k: "amount", type: "range", min: 0, max: 99000000, step: 50000, unit: " đ", label: ["Balance", "Số dư"] },
    { k: "size", type: "range", min: 18, max: 56, step: 2, unit: " px", label: ["Size", "Cỡ chữ"] },
    { k: "currency", type: "chips", label: ["Currency", "Đơn vị"], options: [["đ", "đ"], ["VND", "VND"], ["điểm", "points", "điểm"]] },
    { k: "defaultHidden", type: "check", label: ["Start hidden", "Ẩn sẵn từ đầu"] },
  ],
  Demo: ({ v, small }) => (
    <SoDu key={String(v.defaultHidden)} amount={num(v.amount)} size={small ? 22 : num(v.size)} currency={str(v.currency)} defaultHidden={v.defaultHidden === true} />
  ),
  usage: (v) => code("SoDu", "so-du", tag("SoDu", v, defaults, ["amount"])),
  props: [
    ["amount", "number", "", "The balance, in whole units of the currency.", "Số dư, tính theo đơn vị nguyên của tiền tệ."],
    ["currency", "string", '"đ"', "What is written after the number.", "Chữ viết sau con số."],
    ["label", "string", '"Số dư khả dụng"', 'The small line above the number. Pass "" for none.', 'Dòng nhỏ phía trên con số. Truyền "" để bỏ.'],
    ["hidden", "boolean", "", "Controlled state. Leave it out and the component keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì component tự nhớ."],
    ["defaultHidden", "boolean", "false", "Start with the balance hidden.", "Ẩn số dư từ đầu."],
    ["onHiddenChange", "(hidden: boolean) => void", "", "Called when the eye is pressed.", "Được gọi khi bấm con mắt."],
    ["size", "number", "34", "Font size of the number in px.", "Cỡ chữ của con số, tính bằng px."],
    ["separator", "string", '"."', "Thousands separator.", "Dấu ngăn hàng nghìn."],
    ["color", "string", '"currentColor"', "Colour of the text and the eye.", "Màu chữ và màu con mắt."],
    ["hideLabel", "string", '"Ẩn số dư"', "Screen-reader label of the eye while the balance shows.", "Câu trình đọc màn hình đọc cho con mắt khi số đang hiện."],
    ["showLabel", "string", '"Hiện số dư"', "Screen-reader label of the eye while the balance is hidden.", "Câu trình đọc màn hình đọc cho con mắt khi số đang ẩn."],
    ["maskedLabel", "string", '"Số dư đang ẩn"', "Read in place of the number while it is hidden.", "Câu được đọc thay cho con số khi đang ẩn."],
  ],
}
export default body
