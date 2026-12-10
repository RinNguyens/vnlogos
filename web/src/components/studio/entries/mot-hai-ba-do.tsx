import { MotHaiBaDo } from "@/bits/mot-hai-ba-do"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { shout: "Dô!", size: 64, color: "#f2a91c" }

const body: Body = {
  origin: ["At a Vietnamese drinking table nobody sips alone. Someone counts \"một, hai, ba\", the whole table shouts \"dô!\" and every glass meets in the middle. It is a like button for a page that wants more noise than a heart.", "Trên bàn nhậu không ai uống một mình. Một người hô \"một, hai, ba\", cả bàn đáp \"dô!\" rồi ly cốc chụm hết vào giữa. Dùng làm nút thả tim cho những trang cần ồn ào hơn một trái tim."],
  defaults,
  controls: [
    { k: "shout", type: "chips", label: ["The shout", "Tiếng hô"], options: [["Dô!", "Dô!"], ["Dzô!", "Dzô!"], ["Vô!", "Vô!"], ["Zô!", "Zô!"]] },
    { k: "size", type: "range", min: 44, max: 120, step: 4, unit: " px", label: ["Size", "Cỡ"] },
    { k: "color", type: "color", label: ["Beer", "Màu bia"], options: ["#f2a91c", "#e58a12", "#f5c542", "#b5651d"] },
  ],
  Demo: ({ v, small }) => <MotHaiBaDo shout={str(v.shout)} size={small ? 56 : num(v.size)} color={str(v.color)} style={{ fontSize: small ? 15 : Math.max(14, num(v.size) * 0.26) }} />,
  usage: (v) => code("MotHaiBaDo", "mot-hai-ba-do", tag("MotHaiBaDo", v, defaults, [], ["onCheer={(count) => console.log(count)}"])),
  props: [
    ["count", "number", "", "The number of rounds, if you keep it yourself.", "Số lần cụng, nếu bạn tự giữ."],
    ["defaultCount", "number", "0", "Where an uncontrolled count starts.", "Số bắt đầu khi để nút tự đếm."],
    ["onCheer", "(count: number) => void", "", "Called with the new count after each press.", "Được gọi với số mới sau mỗi lần bấm."],
    ["shout", "string", '"Dô!"', "The word that pops up when the mugs meet.", "Chữ bật ra lúc hai cốc chạm nhau."],
    ["size", "number", "64", "Width of the drawing in px.", "Bề ngang hình vẽ, tính bằng px."],
    ["color", "string", '"#f2a91c"', "Colour of the beer and of the shout.", "Màu bia và màu chữ hô."],
    ["foam", "string", '"#fff6dc"', "Colour of the foam.", "Màu bọt."],
    ["ariaLabel", "string", '"Cụng ly"', "What a screen reader says for the button.", "Câu trình đọc màn hình đọc cho nút."],
  ],
}
export default body
