import { PhaoTet } from "@/bits/phao-tet"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 14, speed: 1, color: "#d6281f", autoPlay: true }

const body: Body = {
  origin: ["Strings of firecrackers used to be hung at the door and lit at midnight to open the new year, and the red paper was left on the ground as a sign of luck. Real firecrackers have been banned in Vietnam since 1995, so a drawn one is the only kind left for a Tết sale or a launch.", "Ngày trước nhà nào cũng treo tràng pháo trước cửa, đốt lúc giao thừa để đón năm mới, xác pháo đỏ để nguyên trên sân lấy may. Pháo nổ bị cấm từ năm 1995, nên giờ muốn đốt thì chỉ còn tràng pháo vẽ, hợp cho trang khuyến mãi Tết hay một buổi ra mắt."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 6, max: 24, step: 1, label: ["Crackers", "Số quả pháo"] },
    { k: "speed", type: "range", min: 0.5, max: 2, step: 0.1, unit: "×", label: ["Speed", "Tốc độ"] },
    { k: "color", type: "color", label: ["Colour", "Màu pháo"], options: ["#d6281f", "#b3171f", "#e0551b", "#c2255c"] },
    { k: "autoPlay", type: "check", label: ["Light it when it comes into view", "Tự đốt khi cuộn tới"] },
  ],
  Demo: ({ v, small }) => (
    <PhaoTet key={`${v.count}-${v.speed}`} count={small ? 8 : num(v.count)} width={small ? 78 : 120} speed={num(v.speed)} color={str(v.color)} autoPlay={v.autoPlay as boolean} />
  ),
  usage: (v) => code("PhaoTet", "phao-tet", tag("PhaoTet", v, defaults, [])),
  props: [
    ["count", "number", "14", "How many firecrackers on the string.", "Số quả pháo trên tràng."],
    ["width", "number", "120", "Width in px. The height follows the number of crackers.", "Bề ngang tính bằng px. Chiều cao tính theo số quả pháo."],
    ["color", "string", '"#d6281f"', "Colour of the crackers and of their paper.", "Màu pháo và xác pháo."],
    ["gold", "string", '"#f2c462"', "Colour of the bands on each cracker.", "Màu hai vòng đai trên mỗi quả."],
    ["speed", "number", "1", "1 pops about nine crackers a second.", "1 là khoảng chín quả nổ mỗi giây."],
    ["autoPlay", "boolean", "true", "Light it by itself when it scrolls into view.", "Tự đốt khi cuộn tới."],
    ["onDone", "() => void", "", "Called when the last cracker has gone off.", "Được gọi khi quả cuối cùng nổ xong."],
    ["ariaLabel", "string", '"Đốt pháo"', "What a screen reader says for the button.", "Câu trình đọc màn hình đọc cho nút."],
  ],
}
export default body
