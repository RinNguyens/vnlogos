import { BanhMi } from "@/bits/banh-mi"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 180, gap: 14, _open: false }

const body: Body = {
  origin: ["A bánh mì is built in layers inside a split loaf: pâté, chả lụa, pickled carrot and daikon, coriander, chili. Pulling the layers apart is a clear way to show what something is made of, whether a product, a plan or a stack of software.", "Ổ bánh mì là một chồng lớp kẹp trong vỏ bánh xẻ đôi: pa-tê, chả lụa, đồ chua, rau mùi, ớt. Tách từng lớp ra là cách dễ hiểu nhất để cho thấy một thứ gồm những gì, dù đó là sản phẩm, kế hoạch hay một bộ công nghệ."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 120, max: 230, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "gap", type: "range", min: 6, max: 26, step: 1, unit: " px", label: ["Space between layers", "Khoảng hở giữa các lớp"] },
    { k: "_open", type: "check", label: ["Keep it open", "Luôn mở"] },
  ],
  Demo: ({ v, small }) => <BanhMi width={small ? 92 : num(v.width)} gap={small ? 8 : num(v.gap)} open={v._open ? true : undefined} />,
  usage: (v) => code("BanhMi", "banh-mi", tag("BanhMi", v, defaults, [], v._open ? ["open"] : [])) + `\n\n// Any stack works:\n// <BanhMi layers={[{ label: "React", color: "#58c4dc", look: "bread" }, { label: "Router", color: "#e9c651" }, { label: "Vite", color: "#8b5cf6", look: "bread" }]} />`,
  props: [
    ["layers", "BanhMiLayer[]", "BANH_MI", "The layers, top to bottom: { label, color, look?, thick? }. look is \"bread\", \"slab\", \"shreds\", \"leaves\" or \"bits\".", "Các lớp từ trên xuống: { label, color, look?, thick? }. look là \"bread\", \"slab\", \"shreds\", \"leaves\" hoặc \"bits\"."],
    ["width", "number", "180", "Width of the stack in px. The labels need about 90 px more on the right.", "Bề ngang ổ bánh tính bằng px. Phần nhãn bên phải cần thêm chừng 90 px."],
    ["gap", "number", "14", "Space between layers when open, in px.", "Khoảng hở giữa các lớp khi mở, tính bằng px."],
    ["open", "boolean", "", "Controlled state. Leave it out and it opens on hover and stays open after a click.", "Trạng thái do bạn giữ. Bỏ trống thì rê chuột là mở, bấm một cái thì giữ nguyên."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when a click opens or closes it.", "Được gọi khi người dùng bấm để mở hoặc đóng."],
    ["ariaLabel", "string", '"Bên trong ổ bánh mì"', "What a screen reader calls the button.", "Tên nút mà trình đọc màn hình đọc lên."],
  ],
}
export default body
