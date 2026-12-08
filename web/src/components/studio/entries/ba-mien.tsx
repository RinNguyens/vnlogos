import { BaMien } from "@/bits/ba-mien"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultValue: "bac", size: 84, accent: "#e0352b", _long: false }

const body: Body = {
  origin: ["Vietnam is spoken of as three regions, Bắc, Trung and Nam, and a great deal changes from one to the next: the accent, the bowl of noodles, the delivery fee. Sites that serve the whole country ask for the region again and again, so the choice is laid out the way the country is, north at the top.", "Người Việt quen chia đất nước làm ba miền Bắc, Trung, Nam, và rất nhiều thứ đổi theo miền: giọng nói, tô bún, phí giao hàng. Trang nào phục vụ cả nước cũng phải hỏi đi hỏi lại bạn ở miền nào, nên lựa chọn được xếp đúng như dáng đất nước, Bắc ở trên cùng."],
  defaults,
  controls: [
    { k: "defaultValue", type: "chips", label: ["Starts at", "Bắt đầu ở"], options: [["bac", "North", "Bắc"], ["trung", "Centre", "Trung"], ["nam", "South", "Nam"]] },
    { k: "size", type: "range", min: 64, max: 140, step: 4, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "accent", type: "color", label: ["Knob colour", "Màu núm"], options: ["#e0352b", "#f2b01e", "#2f8fd0", "#3aa66b"] },
    { k: "_long", type: "check", label: ["Full names", "Ghi đủ tên miền"] },
  ],
  Demo: ({ v, small }) => (
    <BaMien key={str(v.defaultValue)} defaultValue={v.defaultValue === "trung" ? "trung" : v.defaultValue === "nam" ? "nam" : "bac"} size={small ? 76 : num(v.size)} accent={str(v.accent)}
      labels={v._long === true ? ["Miền Bắc", "Miền Trung", "Miền Nam"] : undefined} />
  ),
  usage: (v) => code("BaMien", "ba-mien", tag("BaMien", v, defaults, [], [...(v._long === true ? ['labels={["Miền Bắc", "Miền Trung", "Miền Nam"]}'] : []), "onChange={setRegion}"])),
  props: [
    ["value", '"bac" | "trung" | "nam"', "", "The chosen region. Leave it out and the switch keeps its own.", "Miền đang chọn. Bỏ trống thì công tắc tự nhớ."],
    ["defaultValue", '"bac" | "trung" | "nam"', '"bac"', "The region chosen at the start when value is left out.", "Miền chọn sẵn lúc đầu khi không truyền value."],
    ["onChange", "(value: Mien) => void", "", "Called with the region when one is picked.", "Được gọi kèm tên miền khi người dùng chọn."],
    ["labels", "[string, string, string]", '["Bắc", "Trung", "Nam"]', "The three names, north to south.", "Ba cái tên, từ Bắc vào Nam."],
    ["size", "number", "84", "Height in px. Everything else scales with it.", "Chiều cao tính bằng px. Mọi thứ khác co giãn theo."],
    ["color", "string", '"currentColor"', "Colour of the curve and the names.", "Màu đường cong và chữ."],
    ["accent", "string", '"#e0352b"', "Colour of the knob.", "Màu núm trượt."],
    ["ariaLabel", "string", '"Vùng miền"', "What a screen reader calls the group.", "Tên trình đọc màn hình gọi nhóm lựa chọn."],
  ],
}
export default body
