import { VayRong } from "@/bits/vay-rong"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 46, speed: 7, color: "#12614f", rim: "#f2cf74" }

const body: Body = {
  origin: ["The dragon is carved on temple stairs, painted on pillars and embroidered on robes, and wherever it goes its body is drawn the same way: rows of scales, each lying over the two below. As a background the scales give a surface depth without a picture, and the light crossing it stands in for the body turning.", "Rồng được chạm trên bậc thềm đình chùa, vẽ trên cột, thêu trên áo, và ở đâu thân rồng cũng được thể hiện một kiểu: vảy xếp từng hàng, vảy trên gối lên hai vảy dưới. Làm nền, lớp vảy cho bề mặt có chiều sâu mà không cần hình ảnh, còn dải sáng lướt qua gợi thân rồng đang chuyển mình."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 24, max: 90, step: 2, unit: " px", label: ["Width of a scale", "Bề ngang một vảy"] },
    { k: "speed", type: "range", min: 0, max: 14, unit: " s", label: ["Seconds for the light to cross", "Số giây ánh sáng lướt qua"] },
    { k: "color", type: "color", label: ["Scales", "Màu vảy"], options: ["#12614f", "#7a1f1a", "#1f3f7a", "#2b2b2b"] },
    { k: "rim", type: "color", label: ["Rim and light", "Viền vảy và ánh sáng"], options: ["#f2cf74", "#e6e9ea", "#ff9a5c"] },
  ],
  fill: true,
  Demo: ({ v, small }) => <VayRong size={small ? 30 : num(v.size)} speed={num(v.speed)} color={str(v.color)} rim={str(v.rim)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("VayRong", "vay-rong", tag("VayRong", v, defaults, [], ['className="min-h-96"'], "<h1>Thăng Long</h1>")),
  props: [
    ["size", "number", "46", "Width of one scale in px.", "Bề ngang một vảy, tính bằng px."],
    ["color", "string", '"#12614f"', "Colour of the scales.", "Màu vảy."],
    ["rim", "string", '"#f2cf74"', "Colour of the rim of each scale, and of the light.", "Màu viền vảy, cũng là màu ánh sáng."],
    ["speed", "number", "7", "Seconds for the light to cross. 0 leaves the scales unlit.", "Số giây để dải sáng đi hết bề ngang. 0 là không có ánh sáng."],
    ["children", "ReactNode", "", "Content laid over the scales.", "Nội dung đặt trên nền."],
    ["exported", "scaleTiles(color, rim)", "", "The two tiles as CSS url() values, for plain CSS.", "Hai ô nền dạng url() để dùng trong CSS thuần."],
  ],
}
export default body
