import { NoiLai } from "@/bits/noi-lai"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { from: "cá đối", to: "cối đá", interval: 2600, accent: "#d4452c" }

const body: Body = {
  origin: ["Nói lái swaps the rhymes of two syllables to get a new phrase: cá đối (a mullet) becomes cối đá (a stone mortar), bí mật becomes bật mí. It runs through folk riddles, couplets and everyday jokes, and it only works because Vietnamese syllables split so cleanly into a consonant and a rhyme.", "Nói lái là đổi vần giữa hai tiếng để ra một cụm mới: cá đối thành cối đá, bí mật thành bật mí. Lối chơi chữ này có trong câu đố, câu đối và chuyện đùa hằng ngày, và nó chỉ làm được vì tiếng Việt tách rất gọn thành phụ âm đầu với vần."],
  defaults,
  controls: [
    { k: "from", type: "text", label: ["Said straight", "Nói xuôi"] },
    { k: "to", type: "text", label: ["After the swap", "Nói lái"] },
    { k: "interval", type: "range", min: 0, max: 5000, step: 200, unit: " ms", label: ["Flip every (0: on click)", "Tự lái mỗi (0: chỉ khi bấm)"] },
    { k: "accent", type: "color", label: ["Letters that move", "Màu chữ đổi chỗ"], options: ["#d4452c", "#e0a526", "#2f8f7a", "#4a78d0"] },
  ],
  Demo: ({ v, small }) => (
    <NoiLai from={str(v.from)} to={str(v.to)} interval={num(v.interval)} accent={str(v.accent)}
      style={{ fontSize: small ? 34 : 76, fontWeight: 700, letterSpacing: "-.01em" }} />
  ),
  usage: (v) => code("NoiLai", "noi-lai", tag("NoiLai", v, defaults, ["from", "to"])),
  props: [
    ["from", "string", '"cá đối"', "The phrase as it is said straight.", "Cụm từ lúc nói xuôi."],
    ["to", "string", '"cối đá"', "The phrase after the swap.", "Cụm từ sau khi lái."],
    ["interval", "number", "2600", "Milliseconds between flips. 0 flips on click only.", "Số mili giây giữa hai lần lái. Để 0 thì chỉ lái khi bấm."],
    ["duration", "number", "700", "Milliseconds a letter takes to fly across.", "Số mili giây một chữ bay sang chỗ mới."],
    ["accent", "string", '"#d4452c"', "Colour of the letters that change places.", "Màu của những chữ đổi chỗ."],
    ["flipped", "boolean", "", "Controlled state: true shows `to`. Leave it out and it keeps its own.", "Trạng thái do bạn giữ: true là đang hiện câu lái. Bỏ trống thì nó tự nhớ."],
    ["onFlip", "(flipped: boolean) => void", "", "Called with the new state on every click.", "Được gọi với trạng thái mới mỗi lần bấm."],
    ["splitSyllable(s)", "function", "", "Exported helper: splits a syllable into its initial consonant and its rhyme.", "Hàm đi kèm: tách một tiếng thành phụ âm đầu và vần."],
  ],
}
export default body
