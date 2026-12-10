import { DongXe } from "@/bits/dong-xe"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 44, speed: 1, scale: 1, _night: true }

const body: Body = {
  origin: ["Visitors to Hanoi are told how to cross the street: walk at a steady pace, do not run and do not stop, and the motorbikes will flow around you. Seen from a balcony the traffic really does part and close again like water. Here the pointer is the person crossing.", "Khách mới đến Hà Nội hay được dặn cách sang đường: cứ đi đều bước, đừng chạy, đừng đứng khựng lại, xe máy sẽ tự lách qua. Đứng trên ban công nhìn xuống, dòng xe rẽ ra rồi khép lại y như nước chảy. Ở đây con trỏ chính là người đang sang đường."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 10, max: 100, step: 2, label: ["Bikes", "Số xe"] },
    { k: "speed", type: "range", min: 0.4, max: 2.4, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "scale", type: "range", min: 0.6, max: 1.8, step: 0.1, label: ["Size", "Cỡ xe"] },
    { k: "_night", type: "check", label: ["Headlights on", "Bật đèn pha"] },
  ],
  Demo: ({ v, small }) => (
    <DongXe count={small ? Math.min(16, num(v.count)) : num(v.count)} speed={num(v.speed)} scale={small ? 0.7 : num(v.scale)} light={v._night ? undefined : ""} style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "bg-[#14130f] text-[#cfc6b4]",
  fill: true,
  usage: (v) => code("DongXe", "dong-xe", tag("DongXe", v, defaults, [], [...(v._night ? [] : ['light=""']), 'className="h-96 bg-[#14130f] text-[#cfc6b4]"'])),
  props: [
    ["count", "number", "44", "How many bikes are on the street.", "Số xe trên đường."],
    ["speed", "number", "1", "How fast they ride. 1 is an easy evening pace.", "Xe chạy nhanh hay chậm. 1 là nhịp thong thả buổi tối."],
    ["scale", "number", "1", "Size of a bike. At 1 a bike is about 22 px long.", "Cỡ xe. Ở mức 1 mỗi xe dài chừng 22 px."],
    ["color", "string", "", "Colour of the bikes and riders. Defaults to the text colour.", "Màu xe và người lái. Mặc định lấy màu chữ."],
    ["helmets", "string[]", "six colours", "Helmet colours, handed out in turn.", "Các màu mũ bảo hiểm, chia lần lượt cho từng xe."],
    ["light", "string", '"#ffe9a8"', 'Colour of the headlight beam. Pass "" for a daytime street.', 'Màu vệt đèn pha. Để "" là phố ban ngày, không bật đèn.'],
    ["children", "ReactNode", "", "Content shown in front of the traffic.", "Nội dung nằm phía trước dòng xe."],
  ],
}
export default body
