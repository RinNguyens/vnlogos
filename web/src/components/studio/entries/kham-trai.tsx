import { KhamTrai } from "@/bits/kham-trai"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "Đức lưu quang", wood: "#2a150b", pieces: true, grain: true, seed: 2 }

const body: Body = {
  origin: ["For khảm trai the craftsman saws shapes out of shell, chisels a bed of the same shape into dark wood, and sets the pieces in level with the surface. The shell is brittle, so a long stroke is made of several short pieces. It changes colour as you walk past, which a pointer can stand in for.", "Làm khảm trai, người thợ cưa hình từ vỏ trai, đục vào gỗ sẫm một cái nền đúng hình ấy rồi gắn mảnh trai xuống cho phẳng mặt. Vỏ trai giòn, nên một nét dài phải ghép từ nhiều mảnh ngắn. Đi ngang qua là nó đổi màu, trên trang web thì con trỏ làm thay việc ấy."],
  defaults,
  controls: [
    { k: "_text", type: "text", label: ["Text", "Chữ"] },
    { k: "wood", type: "color", label: ["Wood", "Màu gỗ"], options: ["#2a150b", "#3a1410", "#17120f", "#4a2a14"] },
    { k: "pieces", type: "check", label: ["Cut into pieces", "Ghép từ nhiều mảnh"] },
    { k: "grain", type: "check", label: ["Wood grain", "Vân gỗ"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Seed", "Hạt giống"] },
  ],
  Demo: ({ v, small }) => (
    <KhamTrai wood={str(v.wood)} pieces={v.pieces as boolean} grain={v.grain as boolean} seed={num(v.seed)}
      style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: small ? 24 : "clamp(30px, 7vw, 68px)", lineHeight: 1.15, textAlign: "center", maxWidth: "100%" }}>
      {str(v._text)}
    </KhamTrai>
  ),
  usage: (v) => code("KhamTrai", "kham-trai", tag("KhamTrai", v, defaults, [], [], str(v._text))),
  props: [
    ["children", "ReactNode", "", "The text to inlay.", "Dòng chữ cần khảm."],
    ["wood", "string", '"#2a150b"', 'Colour of the wood. "transparent" leaves only the pearl letters.', 'Màu gỗ. Đặt "transparent" thì chỉ còn nét chữ trai.'],
    ["pearl", "string[]", "KHAM_TRAI_PEARL", "The colours of the shell, in the order they follow each other.", "Các màu của vỏ trai, theo thứ tự nối nhau."],
    ["pieces", "boolean", "true", "Cut the shell into small pieces with dark joints.", "Chia nét chữ thành nhiều mảnh nhỏ, có mạch ghép sẫm."],
    ["grain", "boolean", "true", "Draw the grain of the wood.", "Vẽ vân gỗ."],
    ["seed", "number", "2", "A different seed gives a different plank.", "Đổi hạt giống là ra tấm gỗ khác."],
  ],
}
export default body
