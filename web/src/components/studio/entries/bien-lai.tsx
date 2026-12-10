import { BienLai } from "@/bits/bien-lai"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "QUÁN CƠM MẪU", width: 240, speed: 170, paper: "#fbf9f2" }

const items = [
  { name: "Cơm sườn bì chả", qty: 2, price: 45000 },
  { name: "Canh chua cá", price: 35000 },
  { name: "Trà đá", qty: 3, price: 3000 },
]

const body: Body = {
  origin: ["The small thermal printer sits next to the till in every eatery, pharmacy and convenience shop, and the bill comes out of it in short jerks, one line at a time. It is a good way to show an order summary or a successful payment: people already read that strip of paper as proof.", "Cái máy in nhiệt nhỏ nằm cạnh quầy thu ngân ở quán cơm, tiệm thuốc, cửa hàng tiện lợi nào cũng có, tờ bill nhích ra từng dòng một. Dùng nó để hiện tóm tắt đơn hàng hay báo thanh toán xong là hợp, vì ai cũng coi mảnh giấy ấy là bằng chứng."],
  defaults,
  controls: [
    { k: "title", type: "text", label: ["Shop name", "Tên quán"] },
    { k: "width", type: "range", min: 180, max: 320, step: 10, unit: " px", label: ["Paper width", "Khổ giấy"] },
    { k: "speed", type: "range", min: 60, max: 400, step: 10, unit: " ms", label: ["Time per line", "Thời gian mỗi dòng"] },
    { k: "paper", type: "color", label: ["Paper", "Màu giấy"], options: ["#fbf9f2", "#ffffff", "#fdf3c9", "#fbe3e6"] },
  ],
  Demo: ({ v, small }) => small ? (
    <BienLai items={items.slice(0, 2)} title={str(v.title)} width={150} speed={num(v.speed)} paper={str(v.paper)} footer="Cảm ơn!" />
  ) : (
    <BienLai items={items} title={str(v.title)} subtitle="Bàn 5 · 2 khách" stamp="05/12/2026 12:07 · Số 0042" width={num(v.width)} speed={num(v.speed)} paper={str(v.paper)} />
  ),
  usage: (v) => code("BienLai", "bien-lai", tag("BienLai", v, defaults, [], ["items={items}", 'subtitle="Bàn 5 · 2 khách"', 'stamp="05/12/2026 12:07 · Số 0042"']), `\nconst items = [\n  { name: "Cơm sườn bì chả", qty: 2, price: 45000 },\n  { name: "Canh chua cá", price: 35000 },\n  { name: "Trà đá", qty: 3, price: 3000 },\n];\n`),
  props: [
    ["items", "{ name: string; qty?: number; price: number }[]", "", "The lines of the bill. `qty` defaults to 1; `price` is for one.", "Các dòng trên bill. `qty` mặc định là 1; `price` là đơn giá."],
    ["title", "string", '"QUÁN CƠM MẪU"', "Shop name, printed large at the top.", "Tên quán, in to ở đầu tờ."],
    ["subtitle", "string", "", "One line under the name.", "Một dòng dưới tên quán."],
    ["stamp", "string", "", "One line with the date and bill number, printed as given.", "Một dòng ngày giờ và số bill, in y như bạn đưa."],
    ["footer", "string", '"Cảm ơn quý khách!"', "The last line.", "Dòng cuối."],
    ["totalLabel", "string", '"TỔNG CỘNG"', "Label of the total.", "Nhãn của dòng tổng."],
    ["width", "number", "240", "Width of the paper in px.", "Khổ giấy tính bằng px."],
    ["speed", "number", "170", "Milliseconds per printed line.", "Số mili giây cho mỗi dòng in."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu in khi cuộn tới, hoặc in ngay."],
    ["paper", "string", '"#fbf9f2"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#26221d"', "Colour of the print.", "Màu mực in."],
    ["body", "string", '"#2a2724"', "Colour of the printer's housing.", "Màu vỏ máy in."],
    ["feedLabel", "string", '"In lại"', "Label of the feed button, which prints again.", "Chữ trên nút đẩy giấy, bấm để in lại."],
    ["onDone", "() => void", "", "Called when the last line is out.", "Được gọi khi dòng cuối đã ra hết."],
  ],
}
export default body
