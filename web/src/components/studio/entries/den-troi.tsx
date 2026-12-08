import { DenTroi } from "@/bits/den-troi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 26, speed: 1, wind: 0.3, color: "#ffad55" }

const body: Body = {
  origin: ["Đèn trời, also called đèn Khổng Minh, is a paper lantern lifted by the hot air of a small flame burning under its open mouth. People let them go on festival nights, often with a wish written on the paper. They can start fires, so many places no longer allow them, which leaves a drawn sky as the safe kind.", "Đèn trời, hay đèn Khổng Minh, là chiếc đèn giấy bay lên nhờ hơi nóng của ngọn lửa nhỏ đốt dưới miệng đèn. Người ta thả đèn trong những đêm hội, nhiều khi viết cả điều ước lên giấy. Đèn trời dễ gây cháy nên nhiều nơi đã cấm thả, và bầu trời vẽ thế này là kiểu an toàn."],
  defaults,
  fill: true,
  stage: "text-[#f6ead6]",
  controls: [
    { k: "count", type: "range", min: 6, max: 60, step: 1, label: ["Lanterns", "Số đèn"] },
    { k: "speed", type: "range", min: 0.2, max: 3, step: 0.1, label: ["Rising speed", "Tốc độ bay lên"] },
    { k: "wind", type: "range", min: -1, max: 1, step: 0.1, label: ["Wind", "Gió"] },
    { k: "color", type: "color", label: ["Paper", "Màu giấy"], options: ["#ffad55", "#ff8a4c", "#ffc768", "#ff6f61"] },
  ],
  Demo: ({ v, small }) => <DenTroi count={small ? Math.min(14, num(v.count)) : num(v.count)} speed={num(v.speed)} wind={num(v.wind)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("DenTroi", "den-troi", tag("DenTroi", v, defaults, [], ['className="min-h-96"'], "<h1>Đêm hội</h1>")),
  props: [
    ["count", "number", "26", "How many lanterns are in the sky at once.", "Có bao nhiêu chiếc đèn trên trời cùng lúc."],
    ["speed", "number", "1", "How fast they rise. 1 is an easy climb.", "Đèn bay lên nhanh cỡ nào. 1 là bay thong thả."],
    ["wind", "number", "0.3", "Sideways drift from the wind; negative blows to the left.", "Gió đẩy đèn trôi ngang; số âm là gió thổi sang trái."],
    ["color", "string", '"#ffad55"', "Colour of the lit paper.", "Màu giấy khi đèn sáng."],
    ["sky", "string", '"#0a0d24"', "Colour of the sky at the top.", "Màu trời phía trên cùng."],
    ["children", "ReactNode", "", "Content shown in front of the sky.", "Nội dung hiện phía trước bầu trời."],
  ],
}
export default body
