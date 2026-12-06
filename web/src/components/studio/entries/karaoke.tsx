import { Karaoke } from "@/bits/karaoke"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const SONGS: Record<string, string[]> = {
  pho: ["Phố đêm lên đèn vàng", "Mưa rơi trên mái hiên nhà", "Ai ngồi hát câu ca ngày xưa", "Cho lòng thôi vấn vương"],
  que: ["Quê em có dòng sông xanh", "Chiều chiều con đò về bến", "Mẹ ra đứng đợi bên cầu tre", "Gió đưa hương lúa về nhà"],
}

const defaults: Vals = { _song: "pho", bpm: 96, size: 30, fill: "#2f7bff" }

const body: Body = {
  origin: ["Karaoke is how a Vietnamese family gathering ends: a speaker in the living room, a microphone passed around, and lyrics on the screen turning colour word by word. Every word here is one syllable, which makes the beat-by-beat fill feel natural.", "Cuộc vui nào của người Việt rồi cũng kết thúc bằng karaoke: loa kê giữa phòng khách, micro chuyền tay, lời bài hát trên màn hình đổi màu từng chữ. Tiếng Việt mỗi chữ là một âm tiết, nên chữ đổi màu theo từng nhịp đọc lên rất tự nhiên."],
  defaults,
  controls: [
    { k: "_song", type: "chips", label: ["Lyrics", "Lời"], options: [["pho", "City night", "Phố đêm"], ["que", "Countryside", "Đồng quê"]] },
    { k: "bpm", type: "range", min: 60, max: 150, step: 2, label: ["Tempo (bpm)", "Nhịp (bpm)"] },
    { k: "size", type: "range", min: 18, max: 44, step: 2, unit: " px", label: ["Text size", "Cỡ chữ"] },
    { k: "fill", type: "color", label: ["Sung colour", "Màu chữ đã hát"], options: ["#2f7bff", "#ff4f9a", "#22c55e", "#ff8a1f"] },
  ],
  Demo: ({ v, small }) => (
    <Karaoke lines={SONGS[str(v._song)]} bpm={num(v.bpm)} size={small ? 17 : num(v.size)} fill={str(v.fill)} style={{ width: small ? 250 : "min(620px, 100%)" }} />
  ),
  stage: "bg-[linear-gradient(160deg,#141c3a,#3b1f3d)]",
  usage: (v) => code("Karaoke", "karaoke", tag("Karaoke", v, defaults, [], [`lines={${JSON.stringify(SONGS[str(v._song)])}}`])),
  props: [
    ["lines", "string[]", '["Phố đêm lên đèn vàng", …]', "The lyrics, one string per screen line. Words are split on spaces.", "Lời bài hát, mỗi chuỗi là một dòng trên màn hình. Chữ được tách theo dấu cách."],
    ["bpm", "number", "96", "Tempo: one word is sung on each beat.", "Nhịp: mỗi nhịp hát một chữ."],
    ["intro", "number", "4", "Beats counted in by the dots before the first line.", "Số nhịp đếm bằng chấm tròn trước dòng đầu tiên."],
    ["size", "number", "30", "Font size in px.", "Cỡ chữ tính bằng px."],
    ["color", "string", '"#ffffff"', "Colour of words still to be sung.", "Màu chữ chưa hát tới."],
    ["fill", "string", '"#2f7bff"', "Colour words fill with as they are sung.", "Màu chữ đổi sang khi được hát."],
    ["outline", "string", '"#0a1640"', "Colour of the outline around the letters.", "Màu viền quanh chữ."],
    ["ball", "string", '"#ffd23f"', "Colour of the bouncing ball and the count-in dots.", "Màu quả bóng nảy và các chấm đếm nhịp."],
    ["loop", "boolean", "true", "Start again after the last line.", "Hết bài thì hát lại từ đầu."],
  ],
}
export default body
