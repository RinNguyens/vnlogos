import { SauThanh } from "@/bits/sau-thanh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _word: "ma", interval: 1400, accent: "#d4452c", names: true }

const SETS: Record<string, string[]> = {
  ma: ["ma", "má", "mà", "mả", "mã", "mạ"],
  la: ["la", "lá", "là", "lả", "lã", "lạ"],
  ba: ["ba", "bá", "bà", "bả", "bã", "bạ"],
  le: ["le", "lé", "lè", "lẻ", "lẽ", "lẹ"],
}

const body: Body = {
  origin: ["Vietnamese has six tones, and the same syllable means six different things: ma is a ghost, má a mother, mà but, mả a grave, mã a horse, mạ a rice seedling. Every learner meets this row first, so it makes a clear opening for anything about the language.", "Tiếng Việt có sáu thanh, và cùng một tiếng mang sáu nghĩa khác nhau: ma, má, mà, mả, mã, mạ. Ai học tiếng Việt cũng gặp dãy chữ này đầu tiên, nên nó hợp để mở đầu bất cứ thứ gì nói về tiếng Việt."],
  defaults,
  controls: [
    { k: "_word", type: "chips", label: ["Syllable", "Tiếng"], options: [["ma", "ma"], ["la", "la"], ["ba", "ba"], ["le", "le"]] },
    { k: "interval", type: "range", min: 600, max: 3000, step: 100, unit: " ms", label: ["Time per tone", "Thời gian mỗi thanh"] },
    { k: "accent", type: "color", label: ["Contour colour", "Màu nét cao độ"], options: ["#d4452c", "#e0a526", "#2f8f7a", "#4a78d0"] },
    { k: "names", type: "check", label: ["Tone name", "Tên thanh"] },
  ],
  Demo: ({ v, small }) => (
    <SauThanh forms={SETS[str(v._word)]} interval={num(v.interval)} accent={str(v.accent)} names={v.names === true}
      style={{ fontSize: small ? 64 : 128, fontWeight: 700, letterSpacing: "-.02em" }} />
  ),
  usage: (v) => code("SauThanh", "sau-thanh", tag("SauThanh", v, defaults, [], [`forms={${JSON.stringify(SETS[str(v._word)])}}`, "style={{ fontSize: 128, fontWeight: 700 }}"])),
  props: [
    ["forms", "string[]", '["ma", "má", "mà", "mả", "mã", "mạ"]', "The syllable in its six tones: ngang, sắc, huyền, hỏi, ngã, nặng.", "Một tiếng viết đủ sáu thanh: ngang, sắc, huyền, hỏi, ngã, nặng."],
    ["interval", "number", "1400", "Milliseconds each tone stays. 0 stops the cycle.", "Số mili giây mỗi thanh hiện. Để 0 thì đứng yên."],
    ["tone", "number", "", "Show one tone (0 to 5) and do not cycle.", "Chỉ hiện một thanh (0 đến 5), không tự chuyển."],
    ["accent", "string", '"#d4452c"', "Colour of the contour line.", "Màu nét cao độ."],
    ["color", "string", '"currentColor"', "Colour of the syllable.", "Màu chữ."],
    ["names", "boolean", "true", "Show the tone's name under the syllable.", "Hiện tên thanh dưới chữ."],
  ],
}
export default body
