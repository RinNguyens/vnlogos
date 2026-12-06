import { DoiCat } from "@/bits/doi-cat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { ridges: 5, wind: 1, grains: 180, drift: 1, color: "#dfa76a" }

const body: Body = {
  origin: ["The dunes at Mũi Né change shape with the wind, which is why people call them the flying dunes. A slow, warm ground like this suits a travel page or a quiet hero section.", "Đồi cát Mũi Né đổi dáng theo gió, nên người ta gọi là đồi cát bay. Một nền ấm và chậm như vậy hợp với trang du lịch hay phần mở đầu cần sự tĩnh."],
  defaults,
  fill: true,
  stage: "text-[#4a2616]",
  controls: [
    { k: "ridges", type: "range", min: 2, max: 8, step: 1, label: ["Ridgelines", "Số sống cát"] },
    { k: "wind", type: "range", min: -2, max: 2, step: 0.1, label: ["Wind (negative blows left)", "Gió (số âm là thổi sang trái)"] },
    { k: "grains", type: "range", min: 0, max: 400, step: 20, label: ["Grains in the air", "Lượng cát bay"] },
    { k: "drift", type: "range", min: 0, max: 4, step: 0.1, label: ["Creep of the ridges", "Độ trôi của sống cát"] },
    { k: "color", type: "color", label: ["Sand", "Màu cát"], options: ["#dfa76a", "#e9d3ae", "#d2764a", "#c9a27c"] },
  ],
  Demo: ({ v, small }) => <DoiCat ridges={small ? Math.min(4, num(v.ridges)) : num(v.ridges)} wind={num(v.wind)} grains={small ? Math.round(num(v.grains) / 3) : num(v.grains)} drift={num(v.drift)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("DoiCat", "doi-cat", tag("DoiCat", v, defaults, [], ["className=\"min-h-96\""], "<h1>Mũi Né</h1>")),
  props: [
    ["ridges", "number", "5", "How many ridgelines, far to near.", "Số sống cát, từ xa tới gần."],
    ["color", "string", '"#dfa76a"', "Colour of the sand.", "Màu cát."],
    ["sky", "string", '"#f6e2c4"', "Colour of the sky. It also hazes the far dunes.", "Màu trời, cũng là lớp sương phủ lên các đồi ở xa."],
    ["shade", "string", '"#5d2f1d"', "Colour of the shade on the slip faces.", "Màu bóng đổ ở sườn khuất gió."],
    ["wind", "number", "1", "How hard the wind blows the grains. Negative blows to the left.", "Gió thổi cát mạnh cỡ nào. Số âm là thổi sang trái."],
    ["grains", "number", "180", "How many grains are in the air at once.", "Số hạt cát bay cùng lúc."],
    ["drift", "number", "1", "How fast the ridges creep. 0 keeps them still.", "Sống cát trôi nhanh cỡ nào. 0 là đứng yên."],
    ["children", "ReactNode", "", "Content shown in front of the dunes.", "Nội dung hiện phía trước đồi cát."],
  ],
}
export default body
