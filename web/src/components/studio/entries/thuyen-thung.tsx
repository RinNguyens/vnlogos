import { ThuyenThung } from "@/bits/thuyen-thung"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 132, speed: 1, rower: true, water: "#3d8ea3", label: "Đang tải" }

const body: Body = {
  origin: ["Along the central coast, fishermen get from the beach to their boats in thúng chai: round baskets of woven bamboo sealed with resin, rowed with a single oar. They turn on the spot as easily as they go forward, which is what a loader does too.", "Dọc biển miền Trung, ngư dân ra thuyền lớn bằng thúng chai: cái thúng tre đan tròn, trét dầu rái cho kín nước, chèo bằng một mái. Thúng xoay tại chỗ dễ như đi tới, đúng kiểu một vòng chờ tải."],
  defaults,
  stage: "bg-[#f1e9d8] text-[#2b2019]",
  controls: [
    { k: "size", type: "range", min: 80, max: 260, step: 4, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "speed", type: "range", min: 0.4, max: 2.5, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "rower", type: "check", label: ["Someone rowing", "Có người chèo"] },
    { k: "water", type: "color", label: ["Sea", "Màu nước"], options: ["#3d8ea3", "#2f7f86", "#5a9bb8", "#6e8c7a"] },
    { k: "label", type: "text", label: ["What a screen reader hears", "Câu trình đọc màn hình đọc"] },
  ],
  Demo: ({ v, small }) => <ThuyenThung size={small ? 110 : num(v.size)} speed={num(v.speed)} rower={!!v.rower} water={str(v.water)} label={str(v.label)} />,
  usage: (v) => code("ThuyenThung", "thuyen-thung", tag("ThuyenThung", v, defaults, [])),
  props: [
    ["size", "number", "132", "Width in px. The height follows.", "Bề ngang tính bằng px, chiều cao theo đó mà ra."],
    ["speed", "number", "1", "How fast it bobs and turns.", "Thúng nhấp nhô và xoay nhanh cỡ nào."],
    ["rower", "boolean", "true", "Someone in a conical hat sits inside and sculls.", "Có người đội nón ngồi trong thúng khua chèo."],
    ["hull", "string", '"#2b2019"', "Colour of the tarred hull.", "Màu thân thúng trét dầu rái."],
    ["bamboo", "string", '"#d2a865"', "Colour of the bamboo rim, the weave inside and the hat.", "Màu vành tre, nan đan bên trong và chiếc nón."],
    ["water", "string", '"#3d8ea3"', "Colour of the sea.", "Màu nước biển."],
    ["label", "string", '"Đang tải"', "What a screen reader hears.", "Câu trình đọc màn hình đọc lên."],
  ],
}
export default body
