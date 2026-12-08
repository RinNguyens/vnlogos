import { useState } from "react"
import { DenDau } from "@/bits/den-dau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultChecked: true, size: 160, glow: "#ffb04a", metal: "#c39443" }

// The lamp drives the room it stands in, the way it would as a dark-mode toggle.
function Room({ v, small }: { v: Vals; small?: boolean }) {
  const [night, setNight] = useState(v.defaultChecked === true)
  return (
    <div className="flex items-center gap-6 rounded-xl px-8 py-4 transition-colors duration-700" style={{ background: night ? "#16110c" : "#efe6d3", color: night ? "#e8dcc6" : "#2a2119" }}>
      <DenDau checked={night} onChange={setNight} size={small ? 116 : num(v.size)} glow={str(v.glow)} metal={str(v.metal)} ariaLabel="Chế độ tối" />
      {!small && (
        <div className="max-w-[12rem]">
          <div className="text-xs uppercase tracking-[.14em] opacity-60">{night ? "Chế độ tối" : "Chế độ sáng"}</div>
          <div className="mt-1 text-lg font-semibold leading-snug">{night ? "Thắp đèn lên, ngồi học bài." : "Trời sáng rồi, tắt đèn đi."}</div>
        </div>
      )}
    </div>
  )
}

const body: Body = {
  origin: ["Until the 1990s, power cuts were part of the evening in much of Vietnam, and the kerosene lamp with its glass chimney came out on the table. Turning up the wick and watching the room go gold is a memory many people share, which makes it a warm way to switch a page to dark.", "Cho tới những năm 1990, mất điện buổi tối là chuyện thường ở nhiều nơi, và cây đèn dầu có bóng thuỷ tinh lại được mang ra đặt giữa bàn. Vặn bấc lên rồi nhìn căn phòng sáng vàng là ký ức chung của nhiều người, nên nó là cách ấm áp để chuyển trang sang nền tối."],
  defaults,
  controls: [
    { k: "defaultChecked", type: "check", label: ["Start lit", "Thắp sẵn"] },
    { k: "size", type: "range", min: 110, max: 240, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "glow", type: "color", label: ["Light", "Ánh đèn"], options: ["#ffb04a", "#ffd27a", "#ff8a3d", "#f7e3a1"] },
    { k: "metal", type: "color", label: ["Burner", "Chân bấc"], options: ["#c39443", "#a8a29a", "#9a6a3a", "#3f5f58"] },
  ],
  // The key makes "start lit" take effect in the demo.
  Demo: ({ v, small }) => <Room key={String(v.defaultChecked)} v={v} small={small} />,
  usage: (v) => code("DenDau", "den-dau", tag("DenDau", v, defaults, v.defaultChecked === true ? ["defaultChecked"] : [], ["onChange={(on) => setDark(on)}"])),
  props: [
    ["checked", "boolean", "", "Controlled state: true is lit.", "Trạng thái do bạn giữ: true là đèn sáng."],
    ["defaultChecked", "boolean", "false", "Start lit when uncontrolled.", "Thắp sẵn khi để đèn tự nhớ."],
    ["onChange", "(checked: boolean) => void", "", "Called with the new state.", "Được gọi với trạng thái mới."],
    ["size", "number", "160", "Height in px. The lamp is a little over half as wide.", "Chiều cao tính bằng px. Bề ngang hơn một nửa chiều cao."],
    ["glow", "string", '"#ffb04a"', "Colour of the light thrown round the lamp.", "Màu ánh sáng toả quanh đèn."],
    ["glass", "string", '"#d9ece6"', "Colour of the glass.", "Màu thuỷ tinh."],
    ["metal", "string", '"#c39443"', "Colour of the brass burner and knob.", "Màu đồng của chân bấc và núm vặn."],
    ["oil", "string", '"#d9a03c"', "Colour of the kerosene in the fount.", "Màu dầu hoả trong bầu đèn."],
    ["ariaLabel", "string", '"Đèn dầu"', "What a screen reader calls the switch.", "Tên trình đọc màn hình đọc cho công tắc."],
    ["disabled", "boolean", "false", "The lamp cannot be switched.", "Khoá, không bật tắt được."],
  ],
}
export default body
