import { LoaKeo } from "@/bits/loa-keo"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { bpm: 128, size: 170, color: "#1c1c22", playing: true }

const body: Body = {
  origin: ["The loa kéo is a speaker on wheels with a pull handle, a ring of coloured lights and a microphone or two. It turns up at weddings, house parties and karaoke on the pavement, and the whole lane knows when it is on. Put it next to a headline that should not be ignored.", "Loa kéo là chiếc loa có bánh xe, tay kéo, vòng đèn xanh đỏ và một hai cái micro. Đám cưới, tân gia hay karaoke vỉa hè đều có mặt nó, và bật lên là cả xóm biết. Đặt nó cạnh một dòng tiêu đề mà bạn không muốn ai bỏ qua."],
  defaults,
  controls: [
    { k: "bpm", type: "range", min: 70, max: 170, step: 2, unit: " bpm", label: ["Tempo", "Nhịp độ"] },
    { k: "size", type: "range", min: 100, max: 240, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "color", type: "color", label: ["Cabinet", "Màu thùng loa"], options: ["#1c1c22", "#3a1420", "#16263a", "#2d2a26"] },
    { k: "playing", type: "check", label: ["Playing", "Đang bật"] },
  ],
  Demo: ({ v, small }) => (
    <LoaKeo bpm={num(v.bpm)} size={small ? 120 : num(v.size)} color={str(v.color)} playing={v.playing === true}>
      <div style={{ paddingBottom: small ? 8 : 16, lineHeight: 1.05 }}>
        <div style={{ fontSize: small ? 11 : 13, letterSpacing: ".12em", textTransform: "uppercase", opacity: 0.65 }}>Tối thứ Bảy</div>
        <div style={{ fontSize: small ? 22 : 38, fontWeight: 800, letterSpacing: "-.03em" }}>Tân gia<br />nhà Tư</div>
      </div>
    </LoaKeo>
  ),
  stage: "bg-[#15121c] text-[#f3ead8]",
  usage: (v) => code("LoaKeo", "loa-keo", tag("LoaKeo", v, defaults, [], [], "<h2>Tân gia nhà Tư</h2>")),
  props: [
    ["bpm", "number", "128", "Beats per minute of the bass.", "Số nhịp bass mỗi phút."],
    ["size", "number", "170", "Height of the speaker in px.", "Chiều cao chiếc loa, tính bằng px."],
    ["color", "string", '"#1c1c22"', "Colour of the cabinet.", "Màu thùng loa."],
    ["playing", "boolean", "true", "Set to false to switch it off.", "Đặt false để tắt loa."],
    ["children", "ReactNode", "", "Whatever stands beside the speaker and shakes with it.", "Thứ đứng cạnh loa và rung theo."],
    ["label", "string", '"Loa kéo"', "What a screen reader says for the drawing.", "Câu trình đọc màn hình đọc cho hình vẽ."],
  ],
}
export default body
