import { CotMoc } from "@/bits/cot-moc"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { place: "Hà Nội", distance: 35, road: "QL1A", cap: "#c8201a", width: 150 }

const body: Body = {
  origin: ["Along Vietnamese roads a small concrete stone stands every kilometre, its rounded top painted, giving the road and the distance to the next place. Counted from a bus window they measure out a journey home, which suits any number that is a distance or a total reached.", "Dọc đường ở Việt Nam, cứ mỗi cây số lại có một cột mốc bê tông nhỏ, đầu tròn sơn màu, ghi tên đường và khoảng cách tới nơi kế tiếp. Ngồi xe khách về quê ai cũng từng đếm từng cột, nên nó hợp với mọi con số là quãng đường đã đi hay chặng đã đạt."],
  defaults,
  controls: [
    { k: "place", type: "chips", label: ["Place", "Nơi đến"], options: [["Hà Nội", "Hà Nội"], ["Huế", "Huế"], ["Đà Lạt", "Đà Lạt"], ["TP. Hồ Chí Minh", "TP. Hồ Chí Minh"], ["Cà Mau", "Cà Mau"]] },
    { k: "distance", type: "range", min: 0, max: 2000, label: ["Distance", "Khoảng cách"], unit: " km" },
    { k: "road", type: "chips", label: ["Road", "Tuyến đường"], options: [["QL1A", "QL1A"], ["QL14", "QL14"], ["ĐT741", "ĐT741"]] },
    { k: "cap", type: "color", label: ["Cap", "Màu đầu cột"], options: ["#c8201a", "#1f7a3a", "#d9a21b", "#1c4f9c"] },
    { k: "width", type: "range", min: 110, max: 240, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
  ],
  Demo: ({ v, small }) => <CotMoc place={str(v.place)} distance={num(v.distance)} road={str(v.road)} cap={str(v.cap)} width={small ? 112 : num(v.width)} />,
  usage: (v) => code("CotMoc", "cot-moc", tag("CotMoc", v, defaults, ["place", "distance"])),
  props: [
    ["place", "string", '"Hà Nội"', "The place the road leads to.", "Nơi con đường dẫn tới."],
    ["distance", "number", "35", "How far it is. Whole numbers.", "Còn bao xa, số nguyên."],
    ["road", "string", '"QL1A"', "The road, painted on the cap: \"QL1A\", \"ĐT741\".", "Tên đường sơn trên đầu cột: \"QL1A\", \"ĐT741\"."],
    ["unit", "string", '"km"', "The unit after the number.", "Đơn vị sau con số."],
    ["cap", "string", '"#c8201a"', "Colour of the cap. Red is a national road, green a provincial one.", "Màu đầu cột. Đỏ là quốc lộ, xanh lá là đường tỉnh."],
    ["duration", "number", "1.6", "Seconds the number takes to roll up.", "Số giây để con số lăn lên."],
    ["width", "number", "150", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì co theo."],
  ],
}
export default body
