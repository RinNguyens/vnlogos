import { MucTim } from "@/bits/muc-tim"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Thứ Hai, ngày 7 tháng 12\\nChính tả\\nMùa đông về, cây bàng trước lớp lá đỏ rực.", speed: 12, size: 22, blots: 1, ink: "#46289a" }

const body: Body = {
  origin: ["Generations of Vietnamese pupils learned to write with a fountain pen and purple ink in squared notebooks, copying letters that slope, with thin up-strokes and thick down-strokes. Purple-stained fingers and the odd blot were part of every school day.", "Bao thế hệ học trò Việt Nam tập viết bằng bút máy mực tím trên vở ô li, nắn nót từng con chữ nghiêng, nét thanh nét đậm. Ngón tay dính mực và vài vết mực loang là chuyện ngày nào đi học cũng gặp."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text (\\n for a new line)", "Nội dung (\\n để xuống dòng)"] },
    { k: "speed", type: "range", min: 4, max: 30, label: ["Letters per second", "Số chữ mỗi giây"] },
    { k: "size", type: "range", min: 14, max: 34, step: 2, unit: " px", label: ["Text size", "Cỡ chữ"] },
    { k: "blots", type: "range", min: 0, max: 4, label: ["Blots", "Vết mực loang"] },
    { k: "ink", type: "color", label: ["Ink", "Màu mực"], options: ["#46289a", "#1f3c8f", "#2b2b33", "#b0242c"] },
  ],
  Demo: ({ v, small }) => {
    const text = str(v.text).replace(/\\n/g, "\n")
    return <MucTim key={text} text={small ? "Chính tả\nMùa đông về, lá bàng đỏ rực." : text} speed={num(v.speed)} size={small ? 14 : num(v.size)} blots={num(v.blots)} ink={str(v.ink)} style={{ width: small ? 250 : "min(560px, 100%)" }} />
  },
  // The text goes in as a JS string, so the \n in it is a real line break.
  usage: (v) => code("MucTim", "muc-tim", tag("MucTim", v, { ...defaults, text: v.text }, [], [`text={${JSON.stringify(str(v.text).replace(/\\n/g, "\n"))}}`])),
  props: [
    ["text", "string", '"Thứ Hai, ngày 7 tháng 12\\n…"', "What is written. Use \\n for a new line.", "Nội dung được viết. Dùng \\n để xuống dòng."],
    ["speed", "number", "12", "Letters written per second.", "Số chữ viết được mỗi giây."],
    ["size", "number", "22", "Font size in px. Each line takes two rows of the ruled paper.", "Cỡ chữ tính bằng px. Mỗi dòng chữ chiếm hai hàng ô li."],
    ["ink", "string", '"#46289a"', "Colour of the ink once dry.", "Màu mực khi đã khô."],
    ["wet", "string", '"#8a5cff"', "Colour of the ink while still wet.", "Màu mực lúc còn ướt."],
    ["paper", "string", '"#fdfcf6"', "Colour of the paper.", "Màu giấy."],
    ["rule", "string", '"#b9a6de"', "Colour of the ruled lines.", "Màu dòng kẻ ô li."],
    ["margin", "string", '"#e0737f"', "Colour of the margin line.", "Màu đường kẻ lề."],
    ["blots", "number", "1", "How many blots the pen leaves.", "Số vết mực loang ngòi bút để lại."],
    ["seed", "number", "4", "A different seed puts the blots somewhere else.", "Đổi seed thì vết mực rơi chỗ khác."],
    ["dry", "number", "1800", "Milliseconds the ink takes to dry.", "Mực khô sau bao nhiêu mili giây."],
    ["loop", "boolean", "true", "Write the page again after a pause.", "Viết xong nghỉ một lát rồi viết lại."],
    ["font", "string", "Segoe Print, Palatino…", "Font stack. A handwriting font with Vietnamese letters looks best.", "Bộ phông chữ. Dùng phông viết tay có đủ dấu tiếng Việt là đẹp nhất."],
  ],
}
export default body
