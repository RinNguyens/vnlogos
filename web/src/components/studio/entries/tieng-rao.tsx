import { TiengRao } from "@/bits/tieng-rao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Bánh mì~ nóng giòn~ đây~", stretch: 4, speed: 1, wave: 0.12 }

const body: Body = {
  origin: ["Street vendors in Vietnam sell by voice. Each has a cry, and the way to make it carry down an alley is to hold the last vowel: the bread seller, the sticky rice seller, the man who buys old fans. People know who is passing without looking out. Stretching the vowel on screen brings that sound to a banner or a call to action.", "Hàng rong ở Việt Nam bán bằng giọng. Ai cũng có một câu rao riêng, và muốn tiếng vọng hết con hẻm thì phải ngân chữ cuối: bánh mì, xôi nóng, ai quạt hư bán không. Không cần ngó ra cũng biết ai đang đi ngang. Kéo dài nguyên âm trên màn hình là đưa được âm thanh ấy vào một dòng quảng cáo hay một lời mời bấm."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Cry (~ after a held word)", "Câu rao (~ sau chữ ngân dài)"] },
    { k: "stretch", type: "range", min: 1, max: 8, step: 1, label: ["Extra letters", "Số chữ kéo thêm"] },
    { k: "speed", type: "range", min: 0.4, max: 2.4, step: 0.1, unit: "×", label: ["Speed", "Tốc độ"] },
    { k: "wave", type: "range", min: 0, max: 0.3, step: 0.02, unit: " em", label: ["Ripple", "Độ rung"] },
  ],
  Demo: ({ v, small }) => (
    <TiengRao text={str(v.text)} stretch={small ? Math.min(3, num(v.stretch)) : num(v.stretch)} speed={num(v.speed)} wave={num(v.wave)}
      style={{ fontSize: small ? 22 : 50, fontWeight: 700, lineHeight: 1.5, padding: "0 16px" }} />
  ),
  usage: (v) => code("TiengRao", "tieng-rao", tag("TiengRao", v, defaults, ["text"])),
  props: [
    ["text", "string", "", 'The cry. Put ~ after every word that is drawn out: "Bánh mì~ nóng giòn~ đây~".', 'Câu rao. Thêm ~ sau mỗi chữ cần ngân dài: "Bánh mì~ nóng giòn~ đây~".'],
    ["stretch", "number", "4", "How many extra letters a drawn-out vowel gets.", "Nguyên âm ngân dài được thêm bao nhiêu chữ."],
    ["speed", "number", "1", "1 is a walking pace; higher calls faster.", "1 là nhịp đi bộ; số lớn hơn thì rao nhanh hơn."],
    ["wave", "number", "0.12", "How high the line ripples, in em.", "Dòng chữ rung cao bao nhiêu, tính bằng em."],
    ["loop", "boolean", "true", "Call again after a pause.", "Nghỉ một nhịp rồi rao lại."],
    ["pause", "number", "1700", "Milliseconds between two calls.", "Số mili giây giữa hai lần rao."],
    ["stretchWord(word, n)", "function", "", 'Exported helper: stretchWord("giòn", 2) gives "giòòòn".', 'Hàm đi kèm: stretchWord("giòn", 2) trả về "giòòòn".'],
  ],
}
export default body
