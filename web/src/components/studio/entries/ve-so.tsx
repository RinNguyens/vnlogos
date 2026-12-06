import { VeSo } from "@/bits/ve-so"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { ticket: "408527", result: "8527", speed: 520, width: 300, color: "#f7cfd8" }

const body: Body = {
  origin: ["Lottery tickets are sold on foot at every coffee table in the south, and late in the afternoon people check them (dò số) against the results: finger on the last digit, then the one before it, since prizes are won on the ending digits. The same slow comparison works for a promo code, a lucky-draw number or an order lookup.", "Vé số được mời tận bàn cà phê ở khắp miền Nam, và cứ xế chiều là người ta ngồi dò: đặt ngón tay vào số cuối, rồi lùi dần lên, vì giải tính theo các số cuối. Cách so chậm rãi ấy dùng được cho mã khuyến mãi, số quay thưởng hay tra cứu đơn hàng."],
  defaults,
  controls: [
    { k: "ticket", type: "text", label: ["Ticket number", "Số trên vé"] },
    { k: "result", type: "chips", label: ["Result", "Kết quả"], options: [["27", "27"], ["8527", "8527"], ["408527", "408527"], ["9527", "9527"], ["31", "31"]] },
    { k: "speed", type: "range", min: 150, max: 1000, step: 10, unit: " ms", label: ["Time per digit", "Thời gian mỗi số"] },
    { k: "color", type: "color", label: ["Ticket paper", "Màu vé"], options: ["#f7cfd8", "#cfe8d2", "#fbe7a8", "#cfe0f5"] },
  ],
  Demo: ({ v, small }) => (
    <VeSo ticket={str(v.ticket).replace(/\D/g, "").slice(0, 8) || "0"} result={str(v.result)} speed={num(v.speed)} width={small ? 216 : num(v.width)} color={str(v.color)} />
  ),
  usage: (v) => code("VeSo", "ve-so", tag("VeSo", v, defaults, ["ticket", "result"])),
  props: [
    ["ticket", "string", "", "The number on the ticket.", "Dãy số trên vé."],
    ["result", "string", "", "The winning number. A shorter one is compared with the end of the ticket.", "Số trúng thưởng. Nếu ngắn hơn thì so với các số cuối của vé."],
    ["speed", "number", "520", "Milliseconds spent on each digit.", "Số mili giây dò mỗi chữ số."],
    ["title", "string", '"VÉ SỐ"', "Printed at the top of the ticket.", "Chữ in ở đầu tờ vé."],
    ["note", "string", '"Kỳ 05/12 · 10.000đ"', "The small line on the ticket: the draw, the price.", "Dòng nhỏ trên vé: kỳ quay, giá vé."],
    ["resultLabel", "string", '"Kết quả"', "Label of the result row.", "Nhãn của hàng kết quả."],
    ["width", "number", "300", "Width in px.", "Bề ngang tính bằng px."],
    ["color", "string", '"#f7cfd8"', "Colour of the ticket paper.", "Màu giấy vé."],
    ["ink", "string", '"#7a1630"', "Colour of the print.", "Màu mực in."],
    ["accent", "string", '"#f5b921"', "Colour the matching digits light up in.", "Màu của những số trùng."],
    ["verdict", "(matches: number, win: boolean) => string", "", "The sentence shown at the end.", "Câu hiện ra khi dò xong."],
    ["againLabel", "string", '"Dò lại"', "Label of the button that checks again.", "Chữ trên nút dò lại."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu dò khi cuộn tới, hoặc dò ngay."],
    ["onDone", "(matches: number, win: boolean) => void", "", "Called when the check ends.", "Được gọi khi dò xong."],
  ],
}
export default body
