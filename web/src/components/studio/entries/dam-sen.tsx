import { DamSen } from "@/bits/dam-sen"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { leaves: 16, flowers: 3, flower: "#f29bb8", seed: 2 }

const body: Body = {
  origin: ["Lotus is grown in ponds all over Vietnam, for the flowers, the seeds, the leaves used to wrap cốm, and the tea scented with its stamens. In early summer the leaves cover the water so closely that a boat has to push them aside. That parting and closing is what the pointer does here.", "Sen được trồng ở khắp các đầm ao Việt Nam: lấy hoa, lấy hạt, lấy lá gói cốm, lấy gạo sen ướp trà. Đầu hè lá phủ kín mặt nước, thuyền đi phải rẽ lá mà qua. Con trỏ ở đây làm đúng việc ấy: khua nước cho lá dạt ra rồi lại khép vào."],
  defaults,
  controls: [
    { k: "leaves", type: "range", min: 6, max: 30, step: 1, label: ["Leaves", "Số lá"] },
    { k: "flowers", type: "range", min: 0, max: 6, step: 1, label: ["Open flowers", "Số hoa nở"] },
    { k: "flower", type: "color", label: ["Colour of the petals", "Màu hoa"], options: ["#f29bb8", "#fbe8ee", "#e2649a", "#f6c66a"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Layout", "Cách bày"] },
  ],
  Demo: ({ v, small }) => (
    <DamSen leaves={small ? Math.min(9, num(v.leaves)) : num(v.leaves)} flowers={small ? Math.min(2, num(v.flowers)) : num(v.flowers)} flower={str(v.flower)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("DamSen", "dam-sen", tag("DamSen", v, defaults, [], ['className="h-96"'])),
  props: [
    ["leaves", "number", "16", "How many leaves.", "Số lá sen."],
    ["flowers", "number", "3", "How many open flowers. About as many buds come with them.", "Số bông đã nở. Số nụ đi kèm cũng xấp xỉ chừng ấy."],
    ["color", "string", '"#3f7d4a"', "Colour of the leaves.", "Màu lá."],
    ["flower", "string", '"#f29bb8"', "Colour of the petals.", "Màu cánh hoa."],
    ["water", "string", '"#0e2a2c"', "Colour of the water.", "Màu nước."],
    ["seed", "number", "2", "A different seed lays the pond out differently.", "Đổi số này là đổi cách lá và hoa nằm trên mặt đầm."],
    ["children", "ReactNode", "", "Content shown in front of the pond.", "Nội dung nằm phía trước."],
  ],
}
export default body
