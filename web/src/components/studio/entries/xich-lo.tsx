import { XichLo } from "@/bits/xich-lo"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { progress: 0.4, height: 120, accent: "#b3261e", driver: true }

const body: Body = {
  origin: ["The cyclo is a three-wheeled pedal taxi with the passenger seat in front, under a folding hood, and the driver on a high saddle behind. It used to be everyday transport; today it mostly carries visitors slowly around the old quarters of Hanoi, Huế and Hội An. That unhurried pace suits a reading-progress bar or a delivery tracker.", "Xích lô là chiếc xe đạp ba bánh chở khách: ghế khách nằm phía trước, có mui xếp che nắng, người lái ngồi yên cao phía sau. Ngày trước nó là phương tiện đi lại hằng ngày, nay chủ yếu chở khách thong thả dạo quanh phố cổ Hà Nội, Huế, Hội An. Cái nhịp chậm rãi ấy hợp với thanh tiến độ đọc bài hay theo dõi đơn giao hàng."],
  defaults,
  controls: [
    { k: "progress", type: "range", min: 0, max: 1, step: 0.005, label: ["Progress", "Tiến độ"] },
    { k: "height", type: "range", min: 70, max: 180, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "accent", type: "color", label: ["Seat and hood", "Màu ghế và mui"], options: ["#b3261e", "#1f5fb4", "#1f7a55", "#c98a1a"] },
    { k: "driver", type: "check", label: ["Driver", "Có người lái"] },
  ],
  Demo: ({ v, small }) => (
    <XichLo progress={num(v.progress)} height={small ? 84 : num(v.height)} accent={str(v.accent)} driver={v.driver === true} style={{ width: "100%" }} />
  ),
  usage: (v) => `// Bỏ prop progress đi là xe tự chạy theo thanh cuộn của trang.\n${code("XichLo", "xich-lo", tag("XichLo", v, defaults, ["progress"]))}`,
  props: [
    ["progress", "number", "", "0 is the start of the track, 1 the end. Leave it out to follow the page scroll.", "0 là đầu đường, 1 là cuối đường. Bỏ trống thì chạy theo thanh cuộn của trang."],
    ["height", "number", "120", "Height of the strip in px.", "Chiều cao của dải, tính bằng px."],
    ["color", "string", '"currentColor"', "Colour of the frame, the wheels and the driver. Defaults to the text colour.", "Màu khung xe, bánh xe và người lái. Mặc định lấy màu chữ."],
    ["accent", "string", '"#b3261e"', "Colour of the seat and the hood.", "Màu ghế khách và mui xe."],
    ["driver", "boolean", "true", "Draw the driver.", "Vẽ người lái."],
    ["ground", "boolean", "true", "Draw the line it rides on.", "Vẽ vạch mặt đường."],
    ["ariaLabel", "string", '"Xích lô chạy dọc đường"', "What a screen reader says.", "Câu trình đọc màn hình đọc."],
  ],
}
export default body
