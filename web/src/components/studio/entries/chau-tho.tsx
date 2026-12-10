import { ChauTho } from "@/bits/chau-tho"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { levels: 4, speed: 200, water: "#b98a52", seed: 9 }

const body: Body = {
  origin: ["The Mekong splits into so many arms before it meets the sea that in Vietnamese it is Cửu Long, the Nine Dragons. Its water is brown with silt, the land between the arms is rice, and dug canals cross from one branch to the next.", "Sông Mê Kông chia ra nhiều nhánh trước khi đổ ra biển, nên người Việt gọi là Cửu Long, chín con rồng. Nước sông đục màu phù sa, đất giữa các nhánh là ruộng lúa, và kênh đào nối nhánh này sang nhánh kia."],
  defaults,
  fill: true,
  stage: "text-[#f3ecd8]",
  controls: [
    { k: "levels", type: "range", min: 1, max: 6, step: 1, label: ["Forks", "Số lần chia nhánh"] },
    { k: "speed", type: "range", min: 60, max: 600, step: 20, unit: " px/s", label: ["Growth speed", "Tốc độ sông vươn ra"] },
    { k: "water", type: "color", label: ["River", "Màu nước sông"], options: ["#b98a52", "#c9a06a", "#8fa7a0", "#a8743f"] },
    { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Course of the river", "Dòng chảy"] },
  ],
  Demo: ({ v }) => <ChauTho levels={num(v.levels)} speed={num(v.speed)} water={str(v.water)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("ChauTho", "chau-tho", tag("ChauTho", v, defaults, [], ["className=\"min-h-96\""], "<h1>Miền Tây</h1>")),
  props: [
    ["levels", "number", "4", "How many times the river forks on its way to the sea. Narrow boxes fork less.", "Sông chia nhánh bao nhiêu lần trước khi ra biển. Khung hẹp thì chia ít hơn."],
    ["speed", "number", "200", "How fast the channels grow, in px per second.", "Các nhánh sông vươn ra nhanh cỡ nào, tính bằng px mỗi giây."],
    ["water", "string", '"#b98a52"', "Colour of the river: the silt of the Mekong by default.", "Màu nước sông, mặc định là màu phù sa."],
    ["land", "string", '"#4f6a2e"', "Colour of the land.", "Màu đất liền."],
    ["sea", "string", '"#2a6672"', "Colour of the sea.", "Màu biển."],
    ["seed", "number", "9", "A different seed grows a different delta.", "Đổi số này là ra một châu thổ khác."],
    ["children", "ReactNode", "", "Content shown in front.", "Nội dung hiện phía trước."],
  ],
}
export default body
