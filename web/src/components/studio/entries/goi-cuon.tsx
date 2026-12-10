import { GoiCuon } from "@/bits/goi-cuon"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { trigger: "hover", haze: 0.6, duration: 750, defaultWrapped: true }

// What goes in a summer roll: rice noodles underneath, a line of chives, three halved shrimp on top.
const Filling = ({ w }: { w: number }) => (
  <div style={{ position: "relative", width: w, height: w * 0.3, borderRadius: 999, overflow: "hidden", background: "repeating-linear-gradient(8deg, #f4efe2 0 3px, #e6dfcd 3px 5px)" }}>
    <span style={{ position: "absolute", left: "4%", right: "4%", top: "66%", height: "9%", borderRadius: 99, background: "#3f8f3a" }} />
    <span style={{ position: "absolute", left: "10%", right: "30%", top: "80%", height: "7%", borderRadius: 99, background: "#62a94a" }} />
    {[0, 1, 2].map((i) => (
      <span key={i} style={{ position: "absolute", left: `${11 + i * 27}%`, top: "14%", width: "23%", height: "46%", borderRadius: "50% 50% 46% 46% / 95% 95% 22% 22%", background: "repeating-linear-gradient(90deg, #ee7f52 0 14%, #f9c3a6 14% 20%)", boxShadow: "inset 0 -3px 0 #fbe3d6" }} />
    ))}
  </div>
)

const body: Body = {
  origin: ["Gỏi cuốn is rolled in rice paper thin enough that the shrimp and the herbs show through it. The same half-seen wrap suits a teaser, a spoiler or a prize that should be guessed at before it is opened.", "Gỏi cuốn được cuốn bằng bánh tráng mỏng đến mức nhìn thấy cả tôm lẫn rau bên trong. Kiểu gói nửa kín nửa hở ấy hợp với một lời nhá hàng, một đoạn tiết lộ nội dung, hay món quà muốn người ta đoán trước khi mở."],
  defaults,
  controls: [
    { k: "trigger", type: "chips", label: ["Opens on", "Mở khi"], options: [["hover", "Hover", "Rê chuột"], ["click", "Click", "Bấm"]] },
    { k: "haze", type: "range", min: 0.2, max: 0.95, step: 0.05, label: ["How much the paper hides", "Bánh tráng dày mỏng"] },
    { k: "duration", type: "range", min: 300, max: 1600, step: 50, unit: " ms", label: ["Duration", "Thời gian cuốn"] },
    { k: "defaultWrapped", type: "check", label: ["Start wrapped", "Ban đầu đã cuốn"] },
  ],
  Demo: ({ v, small }) => (
    <GoiCuon key={String(v.defaultWrapped)} trigger={str(v.trigger) as "hover" | "click"} haze={num(v.haze)} duration={num(v.duration)} defaultWrapped={v.defaultWrapped === true} radius={999} pad={small ? 6 : 9}>
      <Filling w={small ? 150 : 260} />
    </GoiCuon>
  ),
  usage: (v) => code("GoiCuon", "goi-cuon", tag("GoiCuon", v, defaults, [], v.defaultWrapped ? ["radius={999}"] : ["defaultWrapped={false}", "radius={999}"], "<p>Tôm, thịt luộc, bún, hẹ và rau thơm.</p>")),
  props: [
    ["children", "ReactNode", "", "What gets wrapped.", "Thứ được cuốn bên trong."],
    ["wrapped", "boolean", "", "Controlled state: true is wrapped. Leave it out and the roll keeps its own.", "Trạng thái do bạn giữ: true là đang cuốn. Bỏ trống thì component tự nhớ."],
    ["defaultWrapped", "boolean", "true", "Start wrapped.", "Ban đầu đã cuốn sẵn."],
    ["onWrappedChange", "(wrapped: boolean) => void", "", "Called when it wraps or unwraps.", "Được gọi khi cuốn lại hoặc mở ra."],
    ["trigger", '"hover" | "click" | "none"', '"hover"', "hover flips it while the pointer or the focus is inside, click toggles, none leaves it to wrapped.", "hover: đảo trạng thái khi chuột hoặc tiêu điểm ở bên trong; click: bấm để đổi; none: chỉ theo prop wrapped."],
    ["haze", "number", "0.6", "How much the paper hides: 0 is clear, 1 is opaque.", "Bánh tráng che bao nhiêu: 0 là trong veo, 1 là kín hẳn."],
    ["pad", "number", "8", "How far the paper reaches past the content on every side, in px.", "Bánh tráng trùm rộng hơn nội dung bao nhiêu px mỗi phía."],
    ["radius", "number", "18", "Corner radius of the wrap in px. A large value gives the roll its round ends.", "Độ bo góc tính bằng px. Số lớn cho hai đầu cuốn tròn."],
    ["duration", "number", "750", "Milliseconds one roll takes.", "Số mili giây cho một lần cuốn."],
    ["paper", "string", '"#fbf7ea"', "Colour of the rice paper.", "Màu bánh tráng."],
    ["ariaLabel", "string", '"Mở cuốn"', "Label of the toggle when trigger is click.", "Nhãn của nút khi trigger là click."],
  ],
}
export default body
