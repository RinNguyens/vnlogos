import { LucBinh } from "@/bits/luc-binh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { clumps: 7, speed: 1, water: "#8f7452", seed: 3 }

const body: Body = {
  origin: ["Water hyacinth floats on every river and canal of the Mekong delta, travelling up and down with the tide in loose rafts, with spikes of pale purple flowers. It stands for drifting in songs and poems, and its dried stems are woven into baskets and mats. On a page it gives a slow sideways drift that never needs attention.", "Lục bình có mặt trên mọi con sông, con rạch miền Tây, kết thành từng đám trôi lên trôi xuống theo con nước, trổ những chùm hoa tím nhạt. Trong câu hò, câu vọng cổ, nó là hình ảnh của phận trôi nổi; cọng lục bình phơi khô thì đem đan giỏ, đan thảm. Đặt lên trang web, nó cho một nhịp trôi ngang chậm rãi, không đòi ai phải nhìn."],
  defaults,
  controls: [
    { k: "clumps", type: "range", min: 2, max: 16, step: 1, label: ["Rafts", "Số đám lục bình"] },
    { k: "speed", type: "range", min: 0, max: 4, step: 0.25, label: ["Current", "Sức nước"] },
    { k: "water", type: "color", label: ["Colour of the water", "Màu nước"], options: ["#8f7452", "#a3835a", "#5f6f5a", "#3c5560"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Rafts' shapes", "Dáng lục bình"] },
  ],
  Demo: ({ v, small }) => (
    <LucBinh clumps={small ? Math.min(4, num(v.clumps)) : num(v.clumps)} speed={num(v.speed)} water={str(v.water)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("LucBinh", "luc-binh", tag("LucBinh", v, defaults, [], ['className="h-96"'])),
  props: [
    ["clumps", "number", "7", "How many rafts of hyacinth are on the water at once.", "Số đám lục bình có mặt trên sông cùng lúc."],
    ["speed", "number", "1", "Speed of the current. 0 is slack water.", "Nước chảy nhanh hay chậm. 0 là lúc nước đứng."],
    ["color", "string", '"#5b9a3f"', "Colour of the leaves.", "Màu lá."],
    ["flower", "string", '"#b9a2e6"', "Colour of the flowers.", "Màu hoa."],
    ["water", "string", '"#8f7452"', "Colour of the water.", "Màu nước sông."],
    ["seed", "number", "3", "A different seed sends different rafts down.", "Đổi số này là đổi dáng các đám lục bình."],
    ["children", "ReactNode", "", "Content shown in front of the river.", "Nội dung nằm phía trước."],
  ],
}
export default body
