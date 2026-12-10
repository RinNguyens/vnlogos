import { BanTinh } from "@/bits/ban-tinh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 1975, rods: 7, bead: 16, color: "#8a3b1e", digits: true }

const body: Body = {
  origin: ["Before the pocket calculator, the abacus sat on the counter of every gold shop, medicine shop and rice merchant, and the click of its beads was the sound of a bill being added up. One bead above the bar counts five, the beads below count one each.", "Trước khi có máy tính bỏ túi, bàn tính nằm trên quầy của mọi tiệm vàng, tiệm thuốc bắc, hàng gạo, và tiếng hạt gảy lách cách là tiếng người ta cộng sổ. Hạt trên xà tính là năm, mỗi hạt dưới xà tính là một."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 9999, step: 1, label: ["Number", "Con số"] },
    { k: "rods", type: "range", min: 4, max: 9, step: 1, label: ["Rods", "Số cọc"] },
    { k: "bead", type: "range", min: 10, max: 26, step: 1, unit: " px", label: ["Bead size", "Cỡ hạt"] },
    { k: "color", type: "color", label: ["Beads", "Màu hạt"], options: ["#8a3b1e", "#2b2420", "#b3761f", "#7a1f1f"] },
    { k: "digits", type: "check", label: ["Digits underneath", "Ghi số bên dưới"] },
  ],
  Demo: ({ v, small }) => <BanTinh value={num(v.value)} onChange={() => {}} rods={small ? 5 : num(v.rods)} bead={small ? 12 : num(v.bead)} color={str(v.color)} digits={small ? false : v.digits === true} />,
  usage: (v) => code("BanTinh", "ban-tinh", tag("BanTinh", v, defaults, ["value"], ["onChange={setValue}"])),
  props: [
    ["value", "number", "", "The number shown: whole and not negative.", "Con số cần hiện: số nguyên, không âm."],
    ["onChange", "(value: number) => void", "", "Called with the new number when a bead is moved by hand. Leave it out and the abacus only displays.", "Được gọi với số mới khi có người gảy hạt. Bỏ trống thì bàn tính chỉ để xem."],
    ["rods", "number", "7", "How many rods, so how many digits.", "Số cọc, cũng là số chữ số."],
    ["bead", "number", "16", "Height of one bead in px. Everything else follows from it.", "Chiều cao một hạt tính bằng px. Mọi kích thước khác tính theo nó."],
    ["color", "string", '"#8a3b1e"', "Colour of the beads.", "Màu hạt."],
    ["frame", "string", '"#2c1a10"', "Colour of the frame and the bar.", "Màu khung và xà ngang."],
    ["digits", "boolean", "true", "Write the digit under each rod.", "Ghi chữ số dưới mỗi cọc."],
  ],
}
export default body
