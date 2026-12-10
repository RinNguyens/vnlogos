import { DenDo, type DenDoLight } from "@/bits/den-do"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { red: 15, green: 12, amber: 3, start: "red", countdown: true }

const body: Body = {
  origin: ["Many junctions in Vietnamese cities have a box next to the traffic light that counts the seconds down, so everyone waiting knows exactly how long is left and engines start revving at three. It is a timer that a whole street already knows how to read.", "Rất nhiều ngã tư ở Việt Nam có bảng đếm giây gắn cạnh đèn tín hiệu. Ai đứng chờ cũng biết còn bao lâu, và cứ đến giây thứ ba là cả hàng xe rục rịch rồ ga. Đó là chiếc đồng hồ đếm ngược mà cả con phố đã quen đọc."],
  defaults,
  controls: [
    { k: "red", type: "range", min: 3, max: 60, step: 1, unit: " s", label: ["Red", "Đèn đỏ"] },
    { k: "green", type: "range", min: 3, max: 60, step: 1, unit: " s", label: ["Green", "Đèn xanh"] },
    { k: "amber", type: "range", min: 1, max: 6, step: 1, unit: " s", label: ["Amber", "Đèn vàng"] },
    { k: "start", type: "chips", label: ["Starts on", "Bắt đầu từ"], options: [["red", "Red", "Đỏ"], ["green", "Green", "Xanh"], ["amber", "Amber", "Vàng"]] },
    { k: "countdown", type: "check", label: ["Countdown box", "Bảng đếm giây"] },
  ],
  Demo: ({ v, small }) => (
    <DenDo red={num(v.red)} green={num(v.green)} amber={num(v.amber)} start={str(v.start) as DenDoLight} countdown={v.countdown === true} height={small ? 124 : 200} />
  ),
  stage: "bg-[#22262b] text-[#e8dcc6]",
  usage: (v) => code("DenDo", "den-do", tag("DenDo", v, defaults, [], ["onChange={(light) => console.log(light)}"])),
  props: [
    ["red", "number", "15", "Seconds of red.", "Số giây đèn đỏ."],
    ["green", "number", "12", "Seconds of green.", "Số giây đèn xanh."],
    ["amber", "number", "3", "Seconds of amber.", "Số giây đèn vàng."],
    ["start", '"red" | "green" | "amber"', '"red"', "The lamp it starts on.", "Đèn sáng đầu tiên."],
    ["running", "boolean", "true", "Set to false to hold the light where it is.", "Đặt false để đèn đứng yên tại chỗ, bật lại thì chạy tiếp."],
    ["onChange", "(light) => void", "", "Called with the new lamp each time the light changes.", "Được gọi mỗi lần đèn chuyển màu, kèm tên đèn mới."],
    ["countdown", "boolean", "true", "Show the box that counts the seconds down.", "Hiện bảng đếm giây."],
    ["height", "number", "170", "Height in px.", "Chiều cao tính bằng px."],
    ["colors", "{ red?, green?, amber? }", "", "Lamp colours, if the defaults do not suit.", "Màu từng đèn, nếu muốn khác mặc định."],
    ["housing", "string", '"#17191b"', "Colour of the housing.", "Màu hộp đèn."],
    ["ariaLabel", "string", "", 'What a screen reader says instead of "Đèn đỏ, còn 12 giây".', 'Câu trình đọc màn hình đọc thay cho "Đèn đỏ, còn 12 giây".'],
  ],
}
export default body
