import { TrongDong } from "@/bits/trong-dong"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 220, rays: 14, birds: 8, speed: 48, spin: true }

const body: Body = {
  origin: ["Đông Sơn bronze drums carry their decoration in rings around a central star: bands of saw-teeth, dotted circles joined by tangents, and long-beaked birds flying anticlockwise. The design is already a set of wheels inside wheels, so letting the rings turn gives a loader that could not come from anywhere else.", "Trống đồng Đông Sơn bày hoa văn thành từng vành quanh ngôi sao giữa mặt trống: vành răng cưa, vành vòng tròn chấm giữa nối nhau bằng tiếp tuyến, và đàn chim mỏ dài bay ngược chiều kim đồng hồ. Tự nó đã là những bánh xe lồng trong nhau, nên chỉ cần cho các vành quay là có một vòng chờ tải không lẫn vào đâu được."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 48, max: 320, step: 4, unit: " px", label: ["Size", "Kích thước"] },
    { k: "rays", type: "range", min: 8, max: 16, step: 2, label: ["Rays of the star", "Số cánh sao"] },
    { k: "birds", type: "range", min: 4, max: 12, step: 1, label: ["Birds", "Số chim"] },
    { k: "speed", type: "range", min: 6, max: 90, step: 2, unit: " s", label: ["Seconds per turn", "Số giây một vòng"] },
    { k: "spin", type: "check", label: ["Turn the rings", "Cho các vành quay"] },
  ],
  Demo: ({ v, small }) => (
    <TrongDong size={small ? 150 : num(v.size)} rays={num(v.rays)} birds={num(v.birds)} speed={num(v.speed)} spin={v.spin as boolean} />
  ),
  stage: "bg-[#14110d] text-[#c9a25a]",
  usage: (v) => code("TrongDong", "trong-dong", tag("TrongDong", v, defaults, [])),
  props: [
    ["size", "number", "220", "Width and height in px.", "Bề ngang và bề cao, tính bằng px."],
    ["color", "string", '"currentColor"', "Colour of the drawing. Defaults to the text colour.", "Màu nét vẽ. Mặc định lấy theo màu chữ."],
    ["rays", "number", "14", "Rays of the star.", "Số cánh của ngôi sao."],
    ["birds", "number", "8", "Birds in the flying ring.", "Số chim trong vành chim bay."],
    ["speed", "number", "48", "Seconds for the slowest ring to go round once.", "Số giây để vành chậm nhất quay hết một vòng."],
    ["spin", "boolean", "true", "Turn the rings. Off shows the drum still.", "Cho các vành quay. Tắt thì mặt trống đứng yên."],
    ["ariaLabel", "string", '"Mặt trống đồng"', 'What a screen reader says. Pass "Đang tải" when it is a loader.', 'Câu trình đọc màn hình đọc. Đặt "Đang tải" khi dùng làm vòng chờ.'],
  ],
}
export default body
