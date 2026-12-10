import { HoaDang } from "@/bits/hoa-dang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 12, speed: 1, radius: 90, _paper: "mixed" }

const PAPER: Record<string, string[]> = {
  mixed: ["#f4a3b5", "#f6c56b", "#ee7b72", "#f7d8df"],
  red: ["#e0443a", "#c92f2f", "#ef6a4f"],
  white: ["#f6efe2", "#efe3cc", "#f9e7ea"],
}

const body: Body = {
  origin: ["On full-moon nights, and on Hội An's lantern nights in particular, people set paper lotus lanterns with a candle inside on the river to remember those they have lost and to send a wish downstream. The slow drift and the warm light on black water make a calm ground for a page.", "Vào những đêm rằm, nhất là đêm phố cổ ở Hội An, người ta thả hoa đăng giấy có cắm nến xuống sông để tưởng nhớ người đã khuất và gửi theo một điều ước. Dòng trôi chậm và ánh lửa ấm trên mặt nước đen là một nền tĩnh cho trang web."],
  defaults,
  fill: true,
  stage: "text-[#f3e9d8]",
  controls: [
    { k: "count", type: "range", min: 4, max: 24, step: 1, label: ["Lanterns", "Số hoa đăng"] },
    { k: "speed", type: "range", min: 0.2, max: 3, step: 0.1, label: ["Current", "Dòng chảy"] },
    { k: "radius", type: "range", min: 30, max: 180, step: 5, unit: " px", label: ["How far the pointer pushes", "Tầm đẩy của con trỏ"] },
    { k: "_paper", type: "chips", label: ["Paper", "Màu giấy"], options: [["mixed", "Mixed", "Nhiều màu"], ["red", "Red", "Đỏ"], ["white", "White", "Trắng"]] },
  ],
  Demo: ({ v, small }) => <HoaDang count={small ? Math.min(8, num(v.count)) : num(v.count)} speed={num(v.speed)} radius={small ? 50 : num(v.radius)} colors={PAPER[str(v._paper)]} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("HoaDang", "hoa-dang", tag("HoaDang", v, defaults, [], [
    ...(v._paper === "mixed" ? [] : [`colors={${JSON.stringify(PAPER[str(v._paper)])}}`]),
    'className="min-h-96"',
  ], "<h1>Đêm rằm</h1>")),
  props: [
    ["count", "number", "12", "How many lanterns are on the water.", "Có bao nhiêu chiếc hoa đăng trên sông."],
    ["speed", "number", "1", "How fast the river carries them. 1 is a slow current.", "Dòng nước đưa hoa đăng đi nhanh cỡ nào. 1 là nước chảy chậm."],
    ["colors", "string[]", '["#f4a3b5", "#f6c56b", "#ee7b72", "#f7d8df"]', "Paper colours the lanterns are folded from.", "Các màu giấy dùng để gấp hoa đăng."],
    ["water", "string", '"#07101c"', "Colour of the water.", "Màu nước sông."],
    ["radius", "number", "90", "How far from the pointer lanterns are pushed away, in px.", "Hoa đăng cách con trỏ bao xa thì bị đẩy ra, tính bằng px."],
    ["children", "ReactNode", "", "Content shown in front of the river.", "Nội dung hiện phía trước dòng sông."],
  ],
}
export default body
