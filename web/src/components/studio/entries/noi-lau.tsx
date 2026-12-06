import { NoiLau } from "@/bits/noi-lau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { split: false, heat: 1, toppings: 16, steam: true, broth: "#a82416" }

const body: Body = {
  origin: ["A hotpot sits in the middle of the table and everyone cooks from it, so it is the usual meal for a group. Places that serve both tastes use a pot split by an S-shaped wall, spicy on one side and mild on the other. It makes a warm ground for a food page or a booking form.", "Nồi lẩu đặt giữa bàn, ai cũng nhúng chung một nồi, nên cứ đi đông là rủ nhau ăn lẩu. Quán chiều cả hai khẩu vị thì dùng nồi uyên ương, vách chữ S chia đôi, một bên cay một bên thanh. Làm nền cho trang ẩm thực hay form đặt bàn thì ấm hẳn lên."],
  defaults,
  controls: [
    { k: "split", type: "check", label: ["Two broths", "Lẩu uyên ương"] },
    { k: "heat", type: "range", min: 0, max: 2, step: 0.1, label: ["Heat", "Độ sôi"] },
    { k: "toppings", type: "range", min: 0, max: 40, step: 1, label: ["Herbs and chilies", "Rau và ớt"] },
    { k: "steam", type: "check", label: ["Steam", "Hơi nước"] },
    { k: "broth", type: "color", label: ["Spicy broth", "Màu nước lẩu cay"], options: ["#a82416", "#c2410c", "#7f1d1d", "#b45309"] },
  ],
  Demo: ({ v, small }) => <NoiLau split={!!v.split} heat={num(v.heat)} toppings={small ? Math.min(9, num(v.toppings)) : num(v.toppings)} steam={!!v.steam} broth={str(v.broth)} style={{ position: "absolute", inset: 0 }} />,
  stage: "bg-[#2a0d08] text-[#fff3df]",
  fill: true,
  usage: (v) => code("NoiLau", "noi-lau", tag("NoiLau", v, defaults, [], ['className="absolute inset-0"'])),
  props: [
    ["split", "boolean", "false", "The two-broth pot: spicy on the left, clear on the right, an S divider between.", "Nồi uyên ương: bên trái cay, bên phải thanh, giữa là vách chữ S."],
    ["broth", "string", '"#a82416"', "Colour of the spicy broth.", "Màu nước lẩu cay."],
    ["clear", "string", '"#e3cf9c"', "Colour of the clear broth, used when split is on.", "Màu nước lẩu thanh, dùng khi bật split."],
    ["heat", "number", "1", "How hard it boils: 0 is still, 1 a simmer, 2 a rolling boil.", "Độ sôi: 0 là lặng, 1 là liu riu, 2 là sôi sùng sục."],
    ["toppings", "number", "16", "How many herbs and chilies float on it.", "Số cọng rau, lát ớt nổi trên mặt."],
    ["steam", "boolean", "true", "Steam drifting over the pot.", "Hơi nước bay ngang mặt nồi."],
    ["seed", "number", "1", "A different seed scatters everything differently.", "Đổi seed thì mọi thứ rải ra kiểu khác."],
    ["children", "ReactNode", "", "Content shown in front of the broth.", "Nội dung nằm phía trước."],
  ],
}
export default body
