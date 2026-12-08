import { CongTacDay } from "@/bits/cong-tac-day"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 150, lamp: true, glow: "#ffd76a", defaultChecked: false }

const body: Body = {
  origin: ["Older bedrooms and boarding rooms have a switch screwed to the ceiling or high on the wall with a cord hanging from it, often tied to the bed frame so the light can be turned off without getting out from under the mosquito net. One tug is on, the next is off.", "Phòng ngủ, phòng trọ ngày trước hay có cái công tắc gắn trên trần hoặc tít trên tường, thòng một sợi dây xuống, nhiều nhà buộc luôn vào thành giường để tắt đèn khỏi phải chui ra khỏi màn. Giật một cái là bật, giật cái nữa là tắt."],
  defaults,
  controls: [
    { k: "defaultChecked", type: "check", label: ["Start with the light on", "Bật đèn sẵn"] },
    { k: "lamp", type: "check", label: ["Show the bulb", "Hiện bóng đèn"] },
    { k: "size", type: "range", min: 110, max: 260, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "glow", type: "color", label: ["Light", "Màu đèn"], options: ["#ffd76a", "#fff3d6", "#ff9d4d", "#9fe0ff"] },
  ],
  // The key makes a change of "start with the light on" take effect in the demo.
  Demo: ({ v, small }) => <CongTacDay key={String(v.defaultChecked)} defaultChecked={v.defaultChecked === true} lamp={v.lamp === true} size={small ? 140 : num(v.size)} glow={str(v.glow)} />,
  usage: (v) => code("CongTacDay", "cong-tac-day", tag("CongTacDay", v, defaults, [], ["onChange={(on) => setLight(on)}"])),
  props: [
    ["checked", "boolean", "", "Controlled state. Leave it out and the switch keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì công tắc tự nhớ."],
    ["defaultChecked", "boolean", "false", "Start with the light on.", "Bật đèn sẵn từ đầu."],
    ["onChange", "(checked: boolean) => void", "", "Called with the new state.", "Được gọi với trạng thái mới."],
    ["size", "number", "150", "Height in px.", "Chiều cao tính bằng px."],
    ["lamp", "boolean", "true", "Draw the bulb that shows the state.", "Vẽ bóng đèn để thấy đang bật hay tắt."],
    ["glow", "string", '"#ffd76a"', "Colour of the light.", "Màu ánh đèn."],
    ["body", "string", '"#f1ece1"', "Colour of the switch body and the bead on the cord.", "Màu thân công tắc và hạt nắm ở đầu dây."],
    ["ariaLabel", "string", '"Công tắc giật"', "What a screen reader calls the switch.", "Tên trình đọc màn hình đọc cho công tắc."],
    ["disabled", "boolean", "false", "The cord cannot be pulled.", "Khoá, không giật được."],
  ],
}
export default body
