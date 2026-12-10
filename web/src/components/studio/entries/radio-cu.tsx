import { RadioCu } from "@/bits/radio-cu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { height: 120, snap: 0.6, wood: "#6a3b22", needle: "#d3261b", sweep: true }

const body: Body = {
  origin: ["Before phones, the family radio sat on a shelf in most Vietnamese homes: the news in the morning, cải lương at night, a story read aloud before sleep. Finding a station meant turning the knob slowly through the hiss until a voice came in clear.", "Thời chưa có điện thoại, nhà nào cũng có cái đài kê trên kệ: sáng nghe thời sự, tối nghe cải lương, khuya nghe đọc truyện. Muốn bắt đài thì vặn núm thật chậm qua mấy đoạn rè rè cho tới khi tiếng người nói rõ hẳn lên."],
  defaults,
  controls: [
    { k: "height", type: "range", min: 80, max: 160, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "snap", type: "range", min: 0.2, max: 1.2, step: 0.1, unit: " MHz", label: ["Snap distance", "Khoảng bắt đài"] },
    { k: "wood", type: "color", label: ["Case", "Màu vỏ gỗ"], options: ["#6a3b22", "#3b2418", "#8a5a33", "#2e3a3a"] },
    { k: "needle", type: "color", label: ["Needle", "Màu kim"], options: ["#d3261b", "#1f1f1f", "#e07a12"] },
    { k: "sweep", type: "check", label: ["Tune in on first view", "Tự dò đài lúc mới hiện"] },
  ],
  Demo: ({ v, small }) => (
    <RadioCu key={String(v.sweep)} height={small ? 84 : num(v.height)} snap={num(v.snap)} wood={str(v.wood)} needle={str(v.needle)} sweep={v.sweep === true}
      style={{ width: small ? 250 : "min(520px, 100%)" }} />
  ),
  usage: (v) => code("RadioCu", "radio-cu", tag("RadioCu", v, defaults, [], ["onChange={(freq, station) => console.log(freq, station?.name)}"])),
  props: [
    ["value", "number", "", "Controlled frequency. Leave it out and the dial keeps its own.", "Tần số do bạn giữ. Bỏ trống thì mặt dò tự nhớ."],
    ["defaultValue", "number", "97.5", "Where the needle rests at first.", "Vị trí kim lúc đầu."],
    ["onChange", "(freq: number, station: RadioStation | null) => void", "", "Called while tuning, with the station when one is in tune and null in between.", "Được gọi khi dò, kèm đài đang bắt được, hoặc null khi đang ở giữa hai đài."],
    ["stations", "{ freq: number; name: string }[]", '[{ freq: 89.5, name: "Ca nhạc" }, …]', "The stations on the band.", "Các đài trên dải sóng."],
    ["min", "number", "88", "Low end of the band.", "Đầu dưới của dải sóng."],
    ["max", "number", "108", "High end of the band.", "Đầu trên của dải sóng."],
    ["band", "string", '"FM"', "Band name printed on the glass.", "Tên băng sóng in trên mặt kính."],
    ["unit", "string", '"MHz"', "Unit printed on the glass.", "Đơn vị in trên mặt kính."],
    ["snap", "number", "0.6", "How close to a station the needle has to be to snap onto it.", "Kim cách đài bao xa thì tự bắt vào đài."],
    ["height", "number", "120", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["sweep", "boolean", "true", "Sweep the needle across the band once when it first comes into view.", "Lần đầu hiện ra thì kim tự lướt qua dải sóng một lượt."],
    ["staticText", "string", '"rè rè…"', "What the label says between stations.", "Chữ hiện ra khi kim nằm giữa hai đài."],
    ["wood", "string", '"#6a3b22"', "Colour of the wooden case.", "Màu vỏ gỗ."],
    ["glass", "string", '"#f1e3be"', "Colour of the dial glass.", "Màu mặt kính."],
    ["needle", "string", '"#d3261b"', "Colour of the needle.", "Màu kim."],
    ["lamp", "string", '"#6dff8f"', "Colour of the tuning lamp.", "Màu đèn báo đài."],
    ["ariaLabel", "string", '"Dò đài"', "What a screen reader calls the dial.", "Tên trình đọc màn hình đọc cho mặt dò."],
  ],
}
export default body
