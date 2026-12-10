import { BangLed } from "@/bits/bang-led"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "PHỞ BÒ TÁI CHÍN - BÚN CHẢ - MỞ CỬA TỪ 6H ĐẾN 22H - KÍNH MỜI QUÝ KHÁCH", color: "red", speed: 26, dot: 5 }

const body: Body = {
  origin: ["Almost every shop front in Vietnam has one: a strip of red lamps running the menu, the opening hours and a welcome, all day and all night. It is the cheapest sign there is and the easiest to read from a passing motorbike.", "Gần như cửa tiệm nào ở Việt Nam cũng có một cái: dải đèn đỏ chạy thực đơn, giờ mở cửa và lời mời khách, suốt ngày suốt đêm. Đó là loại biển rẻ nhất và cũng dễ đọc nhất khi đang ngồi trên xe máy chạy ngang."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text", "Chữ chạy"] },
    { k: "color", type: "chips", label: ["Colour", "Màu đèn"], options: [["red", "Red", "Đỏ"], ["amber", "Amber", "Vàng"], ["green", "Green", "Xanh"]] },
    { k: "speed", type: "range", min: 6, max: 60, step: 2, unit: " /s", label: ["Speed", "Tốc độ"] },
    { k: "dot", type: "range", min: 3, max: 8, step: 1, unit: " px", label: ["Lamp spacing", "Khoảng cách bóng đèn"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ width: "100%", maxWidth: 760, padding: small ? "0 14px" : "0 24px" }}>
      <BangLed text={str(v.text)} color={str(v.color)} speed={num(v.speed)} dot={small ? 3 : num(v.dot)} rows={small ? 16 : 18} />
    </div>
  ),
  usage: (v) => code("BangLed", "bang-led", tag("BangLed", v, defaults, ["text"])),
  props: [
    ["text", "string", "", "What the sign says.", "Dòng chữ trên bảng."],
    ["color", "string", '"red"', '"red", "amber", "green", or any CSS colour.', '"red", "amber", "green", hoặc một màu CSS bất kỳ.'],
    ["speed", "number", "26", "Lamps the text moves per second.", "Số bóng đèn chữ chạy qua mỗi giây."],
    ["dot", "number", "5", "Distance between two lamps in px.", "Khoảng cách giữa hai bóng đèn, tính bằng px."],
    ["rows", "number", "18", "How many lamps tall the sign is.", "Bảng cao bao nhiêu hàng đèn."],
    ["font", "string", '"bold 10px Arial, Helvetica, sans-serif"', "The CSS font the text is sampled from. The size in it is ignored.", "Phông chữ CSS dùng để lấy mẫu. Cỡ chữ ghi trong đó không có tác dụng."],
    ["ground", "string", '"#0b0a0a"', "Colour of the housing behind the lamps.", "Màu vỏ bảng phía sau đèn."],
    ["ledColumns(text, rows, font)", "function", "", "Exported helper: the text as columns of lit and dark lamps. Browser only.", "Hàm đi kèm: trả về chữ dưới dạng từng cột đèn sáng, tắt. Chỉ chạy trên trình duyệt."],
  ],
}
export default body
