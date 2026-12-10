import { GanhHang } from "@/bits/ganh-hang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { progress: 0.35, steps: 14, height: 120, load: "#d9772b", reverse: false }

const body: Body = {
  origin: ["The shoulder pole (đòn gánh) with a basket hung from each end is how fruit, flowers, sticky rice and whole noodle kitchens have been carried through Vietnamese streets on foot. The walk has its own rhythm: short quick steps, with the baskets bouncing in time so the pole does part of the lifting. Tied to scroll, she walks the length of the page as it is read.", "Chiếc đòn gánh với hai đầu quang gánh đã đưa hoa quả, hoa tươi, xôi và cả một hàng bún đi bộ qua bao con phố. Người gánh có nhịp đi riêng: bước ngắn, nhanh, hai đầu gánh nhún theo để cây đòn đỡ bớt sức nặng. Gắn với thanh cuộn, cô đi hết chiều dài trang đúng lúc người đọc đọc xong."],
  defaults,
  controls: [
    { k: "progress", type: "range", min: 0, max: 1, step: 0.005, label: ["Progress", "Tiến độ"] },
    { k: "steps", type: "range", min: 4, max: 40, step: 1, label: ["Steps across", "Số bước chân"] },
    { k: "height", type: "range", min: 70, max: 180, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "load", type: "color", label: ["Goods", "Màu hàng trong gánh"], options: ["#d9772b", "#d8261c", "#6a9a3a", "#e8b21a"] },
    { k: "reverse", type: "check", label: ["Right to left", "Đi từ phải sang trái"] },
  ],
  Demo: ({ v, small }) => (
    <GanhHang progress={num(v.progress)} steps={small ? Math.round(num(v.steps) / 2) : num(v.steps)} height={small ? 84 : num(v.height)} load={str(v.load)} reverse={v.reverse === true} style={{ width: "100%" }} />
  ),
  usage: (v) => `// Bỏ prop progress đi là cô tự đi theo thanh cuộn của trang.\n${code("GanhHang", "ganh-hang", tag("GanhHang", v, defaults, ["progress"]))}`,
  props: [
    ["progress", "number", "", "0 is the start of the strip, 1 the end. Leave it out to follow the page scroll.", "0 là đầu dải, 1 là cuối dải. Bỏ trống thì đi theo thanh cuộn của trang."],
    ["steps", "number", "14", "How many steps she takes from one end to the other.", "Số bước chân từ đầu này sang đầu kia."],
    ["height", "number", "120", "Height of the strip in px.", "Chiều cao của dải, tính bằng px."],
    ["color", "string", '"currentColor"', "Colour of the figure. Defaults to the text colour.", "Màu hình người. Mặc định lấy màu chữ."],
    ["load", "string", '"#d9772b"', "Colour of what is in the baskets.", "Màu hàng trong hai đầu gánh."],
    ["ground", "boolean", "true", "Draw the line she walks on.", "Vẽ vạch mặt đường."],
    ["reverse", "boolean", "false", "Walk from right to left.", "Đi từ phải sang trái."],
    ["ariaLabel", "string", '"Người bán hàng rong gánh hàng đi dọc đường"', "What a screen reader says.", "Câu trình đọc màn hình đọc."],
  ],
}
export default body
