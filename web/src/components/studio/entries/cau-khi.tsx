import { CauKhi } from "@/bits/cau-khi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { current: 1, bamboo: "#bfa95e", water: "#4f918e", _five: false }
const FIVE = ["Đặt hàng", "Xác nhận", "Đóng gói", "Đang giao", "Đã nhận"]

const body: Body = {
  origin: ["In the Mekong Delta a cầu khỉ crosses a canal on a single bamboo or mangrove trunk resting on crossed poles, with one thin rail to hold. You cross it one careful step at a time and it moves under you, which is close to how a long form feels, so the steps of one are laid out along the bridge.", "Ở miền Tây, cầu khỉ bắc qua kênh rạch chỉ bằng một thân tre hay cây đước gác lên mấy cặp cọc bắt chéo, thêm một tay vịn mảnh. Qua cầu phải dò từng bước, cầu thì nhún dưới chân, cũng na ná cảm giác điền một biểu mẫu dài, nên các bước của biểu mẫu được trải dọc cây cầu."],
  defaults,
  controls: [
    { k: "current", type: "range", min: 0, max: 4, step: 1, label: ["Current step", "Bước hiện tại"] },
    { k: "_five", type: "check", label: ["Five steps", "Năm bước"] },
    { k: "bamboo", type: "color", label: ["Bamboo", "Màu tre"], options: ["#bfa95e", "#8fa85a", "#a8794a", "#d9c58a"] },
    { k: "water", type: "color", label: ["Water", "Màu nước"], options: ["#4f918e", "#8a7a4f", "#3f78a8", "#5d8f5a"] },
  ],
  Demo: ({ v, small }) => {
    const steps = small ? ["Chọn", "Trả tiền", "Xong"] : v._five === true ? FIVE : undefined
    return (
      <div style={{ width: "100%", maxWidth: small ? 250 : 560 }}>
        <CauKhi steps={steps} current={small ? 1 : Math.min(steps ? steps.length - 1 : 3, num(v.current))} bamboo={str(v.bamboo)} water={str(v.water)} style={small ? { fontSize: 11 } : undefined} />
      </div>
    )
  },
  usage: (v) => code("CauKhi", "cau-khi", tag("CauKhi", v, defaults, ["current"], [...(v._five === true ? [`steps={${JSON.stringify(FIVE)}}`] : []), "onChange={setStep}"])),
  props: [
    ["steps", "string[]", '["Giỏ hàng", "Địa chỉ", "Thanh toán", "Xong"]', "The names of the steps, one per pair of poles.", "Tên các bước, mỗi bước một cặp cọc."],
    ["current", "number", "0", "Index of the step the walker stands at. Change it and they walk there.", "Thứ tự của bước người đi đang đứng. Đổi số này là họ bước sang chỗ mới."],
    ["onChange", "(index: number) => void", "", "Called with the index when a step is picked.", "Được gọi kèm thứ tự khi người dùng bấm vào một bước."],
    ["bamboo", "string", '"#bfa95e"', "Colour of the bamboo.", "Màu tre."],
    ["water", "string", '"#4f918e"', "Colour of the canal.", "Màu nước kênh."],
    ["color", "string", '"currentColor"', "Colour of the walker, the banks and the names.", "Màu người đi, hai bờ và chữ."],
    ["ariaLabel", "string", '"Các bước"', "What a screen reader calls the bridge.", "Tên trình đọc màn hình gọi cây cầu."],
  ],
}
export default body
