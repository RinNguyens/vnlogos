import { CauDao } from "@/bits/cau-dao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 120, handle: "#1f1c1a", base: "#ece6d8", defaultChecked: false }

const body: Body = {
  origin: ["The cầu dao is the main switch of an older Vietnamese house: a porcelain base by the meter with copper blades and a bakelite handle. Throwing it is a deliberate act, done before fixing a socket or when a storm is coming, and that makes it a good toggle for a setting that matters.", "Cầu dao là công tắc tổng của những căn nhà cũ: đế sứ gắn cạnh công tơ, lưỡi dao bằng đồng, tay nắm bằng nhựa đen. Kéo cầu dao là việc làm có chủ ý, trước khi sửa ổ điện hay lúc trời sắp giông, nên nó hợp với những cài đặt quan trọng."],
  defaults,
  controls: [
    { k: "defaultChecked", type: "check", label: ["Start switched on", "Đóng điện sẵn"] },
    { k: "width", type: "range", min: 80, max: 200, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "handle", type: "color", label: ["Handle", "Tay nắm"], options: ["#1f1c1a", "#a3241c", "#1f4a34", "#5a3a22"] },
    { k: "base", type: "color", label: ["Base", "Đế sứ"], options: ["#ece6d8", "#ffffff", "#cfd6d2", "#3a3632"] },
  ],
  // The key makes a change of "start switched on" take effect in the demo.
  Demo: ({ v, small }) => <CauDao key={String(v.defaultChecked)} defaultChecked={v.defaultChecked === true} width={small ? 104 : num(v.width)} handle={str(v.handle)} base={str(v.base)} />,
  usage: (v) => code("CauDao", "cau-dao", tag("CauDao", v, defaults, [], ["onChange={(on) => setPower(on)}"])),
  props: [
    ["checked", "boolean", "", "Controlled state. Leave it out and the switch keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì cầu dao tự nhớ."],
    ["defaultChecked", "boolean", "false", "Start switched on.", "Đóng điện sẵn từ đầu."],
    ["onChange", "(checked: boolean) => void", "", "Called with the new state.", "Được gọi với trạng thái mới."],
    ["width", "number", "120", "Width in px. The height is four fifths of it.", "Bề ngang tính bằng px. Chiều cao bằng bốn phần năm."],
    ["base", "string", '"#ece6d8"', "Colour of the porcelain base.", "Màu đế sứ."],
    ["copper", "string", '"#c77a3c"', "Colour of the blade, the hinge and the jaw.", "Màu lưỡi dao, bản lề và ngàm."],
    ["handle", "string", '"#1f1c1a"', "Colour of the handle.", "Màu tay nắm."],
    ["spark", "string", '"#ffd34d"', "Colour of the spark and of the pilot light.", "Màu tia lửa và đèn báo."],
    ["ariaLabel", "string", '"Cầu dao"', "What a screen reader calls the switch.", "Tên trình đọc màn hình đọc cho cầu dao."],
    ["disabled", "boolean", "false", "The switch cannot be thrown.", "Khoá, không gạt được."],
  ],
}
export default body
