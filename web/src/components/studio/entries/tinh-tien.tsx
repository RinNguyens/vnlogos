import { TinhTien, type TinhTienItem } from "@/bits/tinh-tien"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "Bàn 3", speed: 1, width: 240, accent: "#c7241b", _lines: 4 }

const ITEMS: TinhTienItem[] = [
  { name: "Lẩu thái", price: 250000 },
  { name: "Mực nướng", price: 120000 },
  { name: "Bia", price: 15000, qty: 6 },
  { name: "Khăn lạnh", price: 2000, qty: 4 },
]

const body: Body = {
  origin: ["In a quán nhậu nobody prints the bill. Someone tears a page from a notebook, writes down what the table had, draws a line, adds it up and rings the total so nobody argues. It suits an order summary or a checkout that should feel personal.", "Ở quán nhậu chẳng ai in hoá đơn. Người ta xé tờ giấy vở, ghi ra những món bàn đã gọi, kẻ một gạch, cộng lại rồi khoanh tròn con số tổng cho khỏi cãi. Hợp với phần tóm tắt đơn hàng hay trang thanh toán cần chút gần gũi."],
  defaults,
  controls: [
    { k: "title", type: "text", label: ["Written at the top", "Dòng đầu tờ giấy"] },
    { k: "_lines", type: "range", min: 1, max: 4, step: 1, label: ["Lines on the bill", "Số món"] },
    { k: "speed", type: "range", min: 0.5, max: 3, step: 0.25, unit: "×", label: ["Writing speed", "Tốc độ viết"] },
    { k: "width", type: "range", min: 200, max: 320, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "accent", type: "color", label: ["Ring around the total", "Màu vòng khoanh"], options: ["#c7241b", "#1d3a8f", "#1f7a3a", "#26221d"] },
  ],
  Demo: ({ v, small }) => {
    const items = ITEMS.slice(0, small ? Math.min(3, num(v._lines)) : num(v._lines))
    // A new speed is written out again on a fresh sheet; new lines already make a fresh sheet.
    return <TinhTien key={num(v.speed)} items={items} title={str(v.title)} speed={small ? 1.4 : num(v.speed)} width={small ? 156 : num(v.width)} accent={str(v.accent)} />
  },
  usage: (v) => {
    const list = ITEMS.slice(0, num(v._lines)).map((it) => `  { name: "${it.name}", price: ${it.price}${it.qty ? `, qty: ${it.qty}` : ""} },`).join("\n")
    return code("TinhTien", "tinh-tien", tag("TinhTien", v, defaults, [], ["items={items}"]), `\nconst items = [\n${list}\n];\n`)
  },
  props: [
    ["items", "{ name: string; price: number; qty?: number }[]", "", "The lines of the bill. `price` is for one, in đồng; `qty` defaults to 1.", "Các dòng trên giấy. `price` là giá một phần, tính bằng đồng; `qty` mặc định là 1."],
    ["title", "string", '"Bàn 3"', "Written and underlined at the top: the table, the date, a name.", "Dòng đầu, có gạch chân: số bàn, ngày, hay tên khách."],
    ["totalLabel", "string", '"Tổng"', "The word before the total.", "Chữ đứng trước số tổng."],
    ["unit", "string", '"đ"', "Written after the total.", "Ghi sau số tổng."],
    ["width", "number", "240", "Width in px. It never grows wider than its container.", "Bề ngang tính bằng px. Không bao giờ rộng hơn khung chứa."],
    ["speed", "number", "1", "1 is an unhurried hand; 2 writes twice as fast.", "1 là viết thong thả; 2 là nhanh gấp đôi."],
    ["ink", "string", '"#1d3a8f"', "Colour of the pen.", "Màu mực bút."],
    ["accent", "string", '"#c7241b"', "Colour of the ring around the total.", "Màu vòng khoanh quanh số tổng."],
    ["paper", "string", '"#fdfbf2"', "Colour of the sheet.", "Màu tờ giấy."],
    ["font", "string", "handwriting stack", "Font stack for the handwriting.", "Font chữ viết tay."],
    ["inView", "boolean", "true", "Start writing when it scrolls into view, or straight away.", "Bắt đầu viết khi cuộn tới, hoặc viết ngay."],
    ["onDone", "(total: number) => void", "", "Called with the total once it has been circled.", "Được gọi kèm số tổng khi đã khoanh xong."],
  ],
}
export default body
