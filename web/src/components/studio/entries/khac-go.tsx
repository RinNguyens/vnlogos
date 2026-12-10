import { KhacGo } from "@/bits/khac-go"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "Vinh hoa phú quý", offset: 2.5, wear: 0.3, by: "letter", outline: true }

const body: Body = {
  origin: ["A Đông Hồ print is made from several carved blocks, one for each colour, and the block with the black lines goes on last. The blocks are lined up by hand, so the colours never sit exactly inside the lines. That small slip is what makes a heading look printed and not typed.", "Tranh Đông Hồ in bằng nhiều ván khắc, mỗi màu một ván, ván nét đen in sau cùng. Ván được đặt bằng tay nên màu chẳng bao giờ nằm khít trong nét. Chính chỗ lệch ấy làm một dòng tiêu đề trông như được in ra chứ không phải gõ ra."],
  defaults,
  controls: [
    { k: "_text", type: "text", label: ["Text", "Chữ"] },
    { k: "offset", type: "range", min: 0, max: 6, step: 0.5, unit: " px", label: ["Out of register", "Độ lệch ván"] },
    { k: "wear", type: "range", min: 0, max: 1, step: 0.05, label: ["Ink that misses", "Mực ăn không đều"] },
    { k: "by", type: "chips", label: ["Change colour", "Đổi màu theo"], options: [["letter", "Each letter", "Từng chữ cái"], ["word", "Each word", "Từng từ"]] },
    { k: "outline", type: "check", label: ["Line block as outline", "Ván nét chỉ in viền"] },
  ],
  Demo: ({ v, small }) => (
    <KhacGo key={`${str(v._text)}${str(v.by)}`} offset={small ? 1.5 : num(v.offset)} rough={small ? 1 : 2} wear={num(v.wear)} by={v.by as "letter" | "word"} outline={v.outline as boolean}
      style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: small ? 26 : "clamp(34px, 8vw, 76px)", lineHeight: 1.15, textAlign: "center", maxWidth: "100%" }}>
      {str(v._text)}
    </KhacGo>
  ),
  usage: (v) => code("KhacGo", "khac-go", tag("KhacGo", v, defaults, [], [], str(v._text))),
  props: [
    ["children", "string", "", "The text to print.", "Dòng chữ cần in."],
    ["colors", "string[]", "KHAC_GO_COLORS", "One ink per colour block. The letters or words take them in turn.", "Mỗi ván màu một màu mực. Chữ lần lượt nhận từng màu."],
    ["ink", "string", '"#1c1611"', "Ink of the line block, printed last.", "Mực của ván nét, in sau cùng."],
    ["paper", "string", '"#eadfc4"', 'Colour of the paper. "transparent" to print on your own page.', 'Màu giấy. Đặt "transparent" nếu in thẳng lên nền trang.'],
    ["offset", "number", "2.5", "How far the blocks sit out of register, in px.", "Các ván lệch nhau bao nhiêu px."],
    ["rough", "number", "2", "How ragged the edge of the ink is, in px.", "Mép mực sần cỡ nào, tính bằng px."],
    ["wear", "number", "0.3", "0 prints solid; towards 1 the ink misses more of the paper.", "0 là in kín; càng gần 1 mực càng ăn không đều."],
    ["by", '"letter" | "word"', '"letter"', "Change colour at every letter or every word.", "Đổi màu theo từng chữ cái hay từng từ."],
    ["outline", "boolean", "true", "The line block prints outlines only, so the colour shows inside.", "Ván nét chỉ in viền để màu lộ ra bên trong."],
    ["gap", "number", "380", "Milliseconds between one block and the next.", "Số mili giây giữa hai lần in ván."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu khi cuộn tới, hoặc chạy ngay."],
  ],
}
export default body
