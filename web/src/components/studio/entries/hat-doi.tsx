import { HatDoi } from "@/bits/hat-doi"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { pace: 1.1, gap: 30, _lines: 4, _replay: 0 }
// Written for this demo in the six-eight metre, not taken from any song.
const LINES = ["Bên ấy có nhớ bên này,", "Bên này vẫn đợi từ ngày sang sông.", "Trầu têm cánh phượng còn nồng,", "Mời người xơi miếng cho lòng bớt xa.", "Người về em vẫn trông ra,", "Trông con đò nhỏ, trông tà áo ai."]

const body: Body = {
  origin: ["Quan họ of Bắc Ninh is sung in pairs: the men's side sings a verse and the women's side must answer it in kind, back and forth through the night. A question and its answer, a quote and a reply, a before and an after all have this shape.", "Quan họ Bắc Ninh hát theo lối đối đáp: bên liền anh ra một câu, bên liền chị phải đối lại cho xứng, cứ thế qua lại suốt canh hát. Một câu hỏi và lời đáp, một lời trích và lời bình, một trước một sau đều mang dáng ấy."],
  defaults,
  controls: [
    { k: "_lines", type: "range", min: 2, max: 6, step: 1, label: ["Lines", "Số câu"] },
    { k: "pace", type: "range", min: 0.4, max: 2, step: 0.1, unit: " s", label: ["Time between lines", "Khoảng nghỉ giữa hai câu"] },
    { k: "gap", type: "range", min: 16, max: 48, step: 2, unit: " px", label: ["Curve height", "Độ cao đường nối"] },
    { k: "_replay", type: "range", min: 0, max: 9, step: 1, label: ["Sing again", "Hát lại"] },
  ],
  Demo: ({ v, small }) => (
    <div className="w-full" style={{ maxWidth: small ? 230 : 440, fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: "italic", fontSize: small ? 12 : 18, lineHeight: 1.35 }}>
      <HatDoi key={`${num(v._replay)}-${num(v._lines)}-${num(v.pace)}`} lines={LINES.slice(0, small ? 3 : num(v._lines))} pace={small ? 0.8 : num(v.pace)} gap={small ? 14 : num(v.gap)} />
    </div>
  ),
  usage: (v) => code("HatDoi", "hat-doi", tag("HatDoi", v, defaults, [], ['lines={["Bên ấy có nhớ bên này,", "Bên này vẫn đợi từ ngày sang sông."]}'])),
  props: [
    ["lines", "ReactNode[]", "", "The lines in order. The first voice has the odd ones, the second answers with the even ones.", "Các câu theo thứ tự. Bên thứ nhất hát câu lẻ, bên thứ hai đáp câu chẵn."],
    ["voices", "[string, string]", '["Liền anh", "Liền chị"]', "The names of the two voices.", "Tên hai bên hát."],
    ["colors", "[string, string]", '["#3f8f7a", "#c8432e"]', "The colours of the two voices.", "Màu của hai bên."],
    ["pace", "number", "1.1", "Seconds between one line and the next.", "Số giây giữa câu này và câu kế."],
    ["gap", "number", "30", "Height in px of the curve between two lines.", "Chiều cao đường cong nối hai câu, tính bằng px."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu khi cuộn tới nơi, hoặc chạy ngay."],
  ],
}
export default body
