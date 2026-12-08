import { BoDau } from "@/bits/bo-dau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Anh ăn cơm chưa?", stagger: 150, accent: "#e0a526", loop: true }

const body: Body = {
  origin: ["Early mobile phones could not type Vietnamese marks, and a message with them cost more, so a whole generation texted without them and guessed the meaning from context. The marks coming back is a small picture of a text becoming Vietnamese again.", "Điện thoại đời đầu không gõ được dấu, mà tin nhắn có dấu lại tốn tiền hơn, nên cả một thế hệ nhắn tin không dấu rồi đoán nghĩa theo ngữ cảnh. Nhìn từng dấu rơi về chỗ cũ cũng là nhìn một câu chữ trở lại thành tiếng Việt."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text", "Câu chữ"] },
    { k: "stagger", type: "range", min: 40, max: 400, step: 10, unit: " ms", label: ["Gap between marks", "Khoảng cách giữa hai dấu"] },
    { k: "accent", type: "color", label: ["Falling mark", "Màu dấu đang rơi"], options: ["#e0a526", "#d4452c", "#2f8f7a", "#4a78d0"] },
    { k: "loop", type: "check", label: ["Loop", "Lặp lại"] },
  ],
  Demo: ({ v, small }) => (
    <BoDau text={str(v.text)} stagger={num(v.stagger)} accent={str(v.accent)} loop={v.loop === true}
      style={{ display: "block", textAlign: "center", padding: "0 16px", fontSize: small ? 24 : 54, fontWeight: 600, lineHeight: 1.5, letterSpacing: "-.01em" }} />
  ),
  usage: (v) => code("BoDau", "bo-dau", tag("BoDau", v, defaults, ["text"])),
  props: [
    ["text", "string", "", "The text as it should read in the end, with all its marks.", "Câu chữ đầy đủ dấu, đúng như lúc đọc được."],
    ["stagger", "number", "150", "Milliseconds between one mark and the next.", "Số mili giây giữa hai dấu liên tiếp."],
    ["pause", "number", "2200", "Milliseconds the finished line stays before it starts over.", "Số mili giây câu đủ dấu đứng yên trước khi chạy lại."],
    ["loop", "boolean", "true", "Start over after the pause.", "Chạy lại sau khi nghỉ."],
    ["accent", "string", '"currentColor"', "Colour of a mark while it is falling.", "Màu của dấu lúc đang rơi."],
    ["stripMarks(text)", "function", "", "Exported helper: the same text with every mark taken off.", "Hàm đi kèm: trả về câu chữ đã bỏ hết dấu."],
  ],
}
export default body
