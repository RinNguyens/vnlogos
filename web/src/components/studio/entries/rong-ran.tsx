import { RongRan } from "@/bits/rong-ran"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 8, size: 30, gap: 0.62, speed: 1 }

const body: Body = {
  origin: ["In rồng rắn lên mây the children line up, each holding the shirt of the one in front, and wind around the yard chanting until the \"doctor\" tries to catch the last in line. A line that follows its leader is also what a pointer trail is, so here the leader follows yours.", "Chơi rồng rắn lên mây, lũ trẻ xếp hàng một, đứa sau túm áo đứa trước, vừa đi vòng vèo quanh sân vừa đọc đồng dao, cho tới khi \"thầy thuốc\" đuổi bắt đứa cuối hàng. Một hàng người bám theo người dẫn đầu cũng chính là vệt đuôi của con trỏ, nên ở đây người dẫn đầu đi theo con trỏ của bạn."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 3, max: 16, step: 1, label: ["Children", "Số trẻ"] },
    { k: "size", type: "range", min: 18, max: 48, step: 2, unit: " px", label: ["Size", "Kích thước"] },
    { k: "gap", type: "range", min: 0.45, max: 1, step: 0.01, label: ["Distance between them", "Khoảng cách giữa các em"] },
    { k: "speed", type: "range", min: 0.4, max: 2.4, step: 0.1, label: ["Speed", "Tốc độ"] },
  ],
  stage: "bg-[#e9dfc8] text-[#3b2a1f]",
  fill: true,
  Demo: ({ v, small }) => <RongRan count={small ? Math.min(7, num(v.count)) : num(v.count)} size={small ? 20 : num(v.size)} gap={num(v.gap)} speed={num(v.speed)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("RongRan", "rong-ran", tag("RongRan", v, defaults, [], ['style={{ height: 320 }}'])),
  props: [
    ["count", "number", "8", "How many children in the line.", "Số trẻ trong hàng."],
    ["size", "number", "30", "Height of one child in px.", "Chiều cao mỗi em, tính bằng px."],
    ["colors", "string[]", "six shirt colours", "Shirt colours, taken in turn down the line.", "Màu áo, lấy lần lượt từ đầu hàng xuống."],
    ["gap", "number", "0.62", "Distance between two children, as a share of their height.", "Khoảng cách giữa hai em, tính theo chiều cao của các em."],
    ["speed", "number", "1", "How fast the leader walks.", "Em dẫn đầu đi nhanh hay chậm."],
    ["color", "string", "text colour", "Colour of legs and shadows.", "Màu chân và bóng đổ."],
    ["children", "ReactNode", "", "Content shown in front of the children.", "Nội dung hiển thị phía trước hàng trẻ."],
  ],
}
export default body
