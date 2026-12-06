import { CanhSen } from "@/bits/canh-sen"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { color: "#c9a227", height: 30, thickness: 1.5, duration: 1.6, flip: false }

const body: Body = {
  origin: ["A band of upturned lotus petals runs round the base of Buddha pedestals, stone stupas and lacquered pillars in pagodas all over the country. It marks where one part of a thing ends and the next begins, which is the job of a divider on a page.", "Một vành cánh sen ngửa chạy quanh chân bệ tượng Phật, tháp đá và chân cột sơn son trong chùa khắp nơi. Nó đánh dấu chỗ phần này dừng và phần kia bắt đầu, cũng chính là việc của một đường phân cách trên trang."],
  defaults,
  controls: [
    { k: "height", type: "range", min: 16, max: 64, step: 2, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "thickness", type: "range", min: 0.75, max: 3, step: 0.25, unit: " px", label: ["Line", "Nét"] },
    { k: "duration", type: "range", min: 0.4, max: 4, step: 0.2, unit: " s", label: ["Time to draw", "Thời gian vẽ"] },
    { k: "flip", type: "check", label: ["Petals point down", "Cánh sen úp xuống"] },
    { k: "color", type: "color", label: ["Colour", "Màu"], options: ["#c9a227", "#e8dcc6", "#c0392b", "#7f9c84"] },
  ],
  Demo: ({ v, small }) => {
    const h = small ? 20 : num(v.height)
    // A new key draws the band again whenever a setting changes.
    const band = <CanhSen key={`${h}-${num(v.thickness)}-${num(v.duration)}-${String(v.flip)}-${str(v.color)}`} height={h} thickness={num(v.thickness)} duration={num(v.duration)} flip={!!v.flip} color={str(v.color)} />
    return (
      <div className="w-full text-center" style={{ maxWidth: small ? 230 : 520, padding: small ? "0 8px" : "0 24px" }}>
        <div style={{ fontSize: small ? 10 : 12, letterSpacing: ".3em", textTransform: "uppercase", opacity: 0.6 }}>Phần hai</div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: small ? 18 : 30, lineHeight: 1.2, margin: small ? "4px 0 10px" : "6px 0 18px" }}>Chùa làng ngày rằm</div>
        {band}
        {!small && <p style={{ marginTop: 18, fontSize: 14, lineHeight: 1.6, opacity: 0.7 }}>Sáng mười lăm, mẹ đi chùa từ sớm, mang theo nải chuối và bó hoa huệ.</p>}
      </div>
    )
  },
  usage: (v) => code("CanhSen", "canh-sen", tag("CanhSen", v, defaults, ["color"])),
  props: [
    ["color", "string", '"currentColor"', "Colour of the line. Defaults to the text colour.", "Màu nét. Mặc định theo màu chữ."],
    ["height", "number", "30", "Height of the band, in px. The petals are sized from it.", "Chiều cao dải, tính bằng px. Cánh sen to nhỏ theo nó."],
    ["thickness", "number", "1.5", "Thickness of the line, in px.", "Độ dày nét, tính bằng px."],
    ["duration", "number", "1.6", "Seconds for the row to finish drawing.", "Số giây để vẽ xong cả hàng."],
    ["flip", "boolean", "false", "Petals point down, as on the lower half of a pedestal.", "Cánh sen úp xuống, như nửa dưới của bệ tượng."],
    ["inView", "boolean", "true", "Start drawing when it scrolls into view. false draws straight away.", "Chỉ bắt đầu vẽ khi cuộn tới. false thì vẽ ngay."],
  ],
}
export default body
