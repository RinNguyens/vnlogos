import { MuaPhun } from "@/bits/mua-phun"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { beads: 1, mist: 0.5, speed: 1, wind: 0.3 }

const body: Body = {
  origin: ["From late winter into spring the North gets mưa phùn: rain so fine it hangs in the air more than it falls, for days on end. Nothing gets soaked, but every window is covered in beads. It sits well over a photo or a quiet heading.", "Từ cuối đông sang xuân, miền Bắc có mưa phùn: hạt mưa nhỏ tới mức lơ lửng nhiều hơn là rơi, có khi kéo dài cả tuần. Không ướt áo, nhưng cửa kính nào cũng lấm tấm nước. Đặt lên một tấm ảnh hay một dòng tiêu đề trầm đều hợp."],
  defaults,
  fill: true,
  stage: "bg-[linear-gradient(#4e5b63,#6d7a78)] text-[#eef3f1]",
  controls: [
    { k: "beads", type: "range", min: 0.2, max: 2, step: 0.1, label: ["Beads on the pane", "Lượng nước đọng trên kính"] },
    { k: "mist", type: "range", min: 0, max: 1, step: 0.05, label: ["Mist", "Sương"] },
    { k: "speed", type: "range", min: 0.2, max: 4, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "wind", type: "range", min: -1.5, max: 1.5, step: 0.1, label: ["Slant of the rain", "Độ xiên của mưa"] },
  ],
  Demo: ({ v, small }) => <MuaPhun beads={small ? num(v.beads) * 1.4 : num(v.beads)} mist={num(v.mist)} speed={num(v.speed)} wind={num(v.wind)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("MuaPhun", "mua-phun", tag("MuaPhun", v, defaults, [], ["className=\"min-h-96 bg-slate-600 text-slate-100\""], "<h1>Hà Nội, tháng Hai</h1>")),
  props: [
    ["color", "string", "", "Colour of the water and the mist. Defaults to the text colour.", "Màu nước và sương. Mặc định theo màu chữ."],
    ["beads", "number", "1", "How crowded the pane is with beads.", "Kính đọng nhiều nước cỡ nào."],
    ["mist", "number", "0.5", "How thick the mist is, 0 to 1.", "Sương dày cỡ nào, từ 0 đến 1."],
    ["speed", "number", "1", "How fast beads grow and run.", "Hạt nước lớn và chảy nhanh cỡ nào."],
    ["wind", "number", "0.3", "Slant of the drizzle. Negative leans to the left.", "Độ xiên của mưa. Số âm là xiên sang trái."],
    ["children", "ReactNode", "", "Content shown behind the pane.", "Nội dung nằm sau lớp kính."],
  ],
}
export default body
