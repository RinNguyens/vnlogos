import { MuaRao } from "@/bits/mua-rao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { density: 1, wind: 0.16, speed: 1, umbrella: "#c8201a" }

const body: Body = {
  origin: ["A mưa rào arrives with almost no warning: the sky darkens, the wind picks up, and a few minutes later the rain is coming down in ropes and bouncing off the road. In the south during the rainy season it happens most afternoons, and it is usually over within the hour. Everyone on the street dives under an awning or opens an umbrella, which is what the pointer does here.", "Mưa rào đến gần như không báo trước: trời sầm lại, gió nổi lên, vài phút sau nước đã trút xuống trắng trời, bắn tung trên mặt đường. Ở miền Nam vào mùa mưa, chiều nào cũng dễ gặp một trận, và thường chưa đầy một tiếng là tạnh. Người đi đường ai nấy tạt vội vào mái hiên hoặc bung ô ra, đúng như việc con trỏ làm ở đây."],
  defaults,
  controls: [
    { k: "density", type: "range", min: 0.3, max: 2, step: 0.1, label: ["How heavy", "Độ nặng hạt"] },
    { k: "wind", type: "range", min: -0.4, max: 0.4, step: 0.02, label: ["Slant", "Độ tạt của gió"] },
    { k: "speed", type: "range", min: 0.5, max: 1.6, step: 0.1, label: ["Speed", "Tốc độ rơi"] },
    { k: "umbrella", type: "color", label: ["Umbrella", "Màu ô"], options: ["#c8201a", "#1f5fb4", "#e8b21a", "#2a2a2e"] },
  ],
  Demo: ({ v, small }) => (
    <MuaRao density={small ? num(v.density) * 0.8 : num(v.density)} wind={num(v.wind)} speed={num(v.speed)} umbrella={str(v.umbrella)} style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "bg-[#161d23] text-[#c3d2dc]",
  fill: true,
  usage: (v) => code("MuaRao", "mua-rao", tag("MuaRao", v, defaults, [], ['className="h-96 bg-[#161d23] text-[#c3d2dc]"'])),
  props: [
    ["density", "number", "1", "How heavy the rain is. 1 is a proper downpour.", "Mưa nặng hạt đến đâu. 1 là một trận mưa rào đúng nghĩa."],
    ["wind", "number", "0.16", "How much the rain leans: 0 falls straight, 0.3 is a gusty slant, negative leans the other way.", "Mưa tạt nghiêng bao nhiêu: 0 là rơi thẳng, 0.3 là gió giật, số âm thì tạt về phía ngược lại."],
    ["speed", "number", "1", "How fast it falls.", "Tốc độ rơi."],
    ["color", "string", "", "Colour of the rain. Defaults to the text colour.", "Màu hạt mưa. Mặc định lấy màu chữ."],
    ["umbrella", "string", '"#c8201a"', 'Colour of the umbrella the pointer carries. Pass "" for no umbrella.', 'Màu chiếc ô con trỏ cầm theo. Để "" là không có ô.'],
    ["children", "ReactNode", "", "Content shown in front of the rain.", "Nội dung nằm phía trước màn mưa."],
  ],
}
export default body
