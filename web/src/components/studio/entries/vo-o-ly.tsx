import { VoOLy } from "@/bits/vo-o-ly"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { cell: 24, rows: 4, color: "#8f78c4", _text: true }

const body: Body = {
  origin: ["Every Vietnamese child learns to write in a vở ô ly. Each big square is cut into fine rows so the teacher can say exactly how tall a letter should be: two rows for a, five for h. The red margin is where the teacher's marks go.", "Đứa trẻ Việt nào cũng tập viết trên vở ô ly. Mỗi ô vuông lớn chia thành những dòng ly nhỏ để cô giáo dặn được từng nét: chữ a cao hai ly, chữ h cao năm ly. Phần lề đỏ là chỗ cô chấm điểm, ghi lời phê."],
  defaults,
  controls: [
    { k: "cell", type: "range", min: 14, max: 36, step: 2, unit: " px", label: ["Square size", "Cỡ ô vuông"] },
    { k: "rows", type: "range", min: 2, max: 5, step: 1, label: ["Rows per square", "Số ly mỗi ô"] },
    { k: "color", type: "color", label: ["Line colour", "Màu dòng kẻ"], options: ["#8f78c4", "#5f86c9", "#5fa58a", "#9a9a9a"] },
    { k: "_text", type: "check", label: ["Show writing", "Hiện chữ viết"] },
  ],
  Demo: ({ v, small }) => (
    <VoOLy cell={small ? 16 : num(v.cell)} rows={num(v.rows)} color={str(v.color)} style={{ position: "absolute", inset: 0, fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}>
      {v._text === true ? (
        <>
          <div style={{ textAlign: "right", paddingRight: "8%" }}>Thứ Hai, ngày 6 tháng 9</div>
          <div style={{ textAlign: "center", fontStyle: "normal", fontWeight: 700, color: "#c0262d" }}>Tập viết</div>
          <div>Nét chữ nết người.</div>
          <div>Em yêu trường em.</div>
        </>
      ) : undefined}
    </VoOLy>
  ),
  stage: "bg-[#fdfcf6]",
  fill: true,
  usage: (v) => code("VoOLy", "vo-o-ly", tag("VoOLy", v, defaults, [], ['style={{ position: "absolute", inset: 0 }}'], v._text === true ? "<div>Nét chữ nết người.</div>" : undefined)),
  props: [
    ["children", "ReactNode", "", "Text written on the page. Use elements without vertical margins.", "Chữ viết trên trang. Dùng thẻ không có lề trên dưới để dòng chữ khớp ô."],
    ["cell", "number", "24", "Side of one big square in px. The font size follows it.", "Cạnh một ô vuông lớn, tính bằng px. Cỡ chữ đi theo nó."],
    ["rows", "number", "4", "How many ô ly rows each big square is split into.", "Mỗi ô lớn chia thành mấy dòng ly."],
    ["color", "string", '"#8f78c4"', "Colour of the grid lines.", "Màu dòng kẻ."],
    ["margin", "number", "cell * 3", "Distance from the left edge to the red margin line in px.", "Khoảng cách từ mép trái tới đường lề đỏ, tính bằng px."],
    ["marginColor", "string", '"#e0525b"', "Colour of the margin line.", "Màu đường lề."],
    ["paper", "string", '"#fdfcf6"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#2c3b98"', "Colour of the writing.", "Màu mực."],
    ["lineSpan", "number", "2", "How many big squares one line of text takes.", "Mỗi dòng chữ chiếm mấy ô lớn."],
    ["baseline", "number", "0.35", "Where the baseline sits below the middle of a line, in font sizes. Tune it for your font.", "Chân chữ nằm dưới giữa dòng bao nhiêu, tính theo cỡ chữ. Chỉnh lại nếu phông của bạn lệch dòng."],
    ["offsetY", "number", "0", "Only for voOLyBackground(): moves the horizontal lines down by this many px.", "Chỉ dùng với voOLyBackground(): đẩy dòng kẻ ngang xuống bấy nhiêu px."],
  ],
}
export default body
