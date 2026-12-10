import { TrangRam } from "@/bits/trang-ram"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { day: 11, size: 160, color: "#f6eccd", caption: true, glow: true }

const body: Body = {
  origin: ["A lunar month is the moon's own cycle, so the date tells you the moon: nothing on the 1st, a half at thượng huyền around the 8th, full on rằm, a half again at hạ huyền around the 23rd. People still glance up to check the date, and rằm tháng Tám is the night of the Mid-Autumn festival.", "Tháng âm đi theo đúng một vòng trăng, nên biết ngày là biết trăng: mùng 1 không trăng, khoảng mùng 8 là thượng huyền, rằm thì tròn, khoảng 23 là hạ huyền. Nhiều người vẫn ngước nhìn trăng để đoán ngày, và rằm tháng Tám là đêm Trung thu."],
  defaults,
  stage: "bg-[#0c1120] text-[#e9e4d4]",
  controls: [
    { k: "day", type: "range", min: 1, max: 30, step: 1, label: ["Lunar day", "Ngày âm"] },
    { k: "size", type: "range", min: 80, max: 240, step: 10, unit: " px", label: ["Size", "Đường kính"] },
    { k: "color", type: "color", label: ["Moonlight", "Màu trăng"], options: ["#f6eccd", "#ffd98a", "#e6ecf5", "#f3b98a"] },
    { k: "caption", type: "check", label: ["Name underneath", "Gọi tên bên dưới"] },
    { k: "glow", type: "check", label: ["Glow", "Quầng sáng"] },
  ],
  Demo: ({ v, small }) => <TrangRam day={num(v.day)} size={small ? 84 : num(v.size)} color={str(v.color)} caption={v.caption === true} glow={v.glow === true} />,
  usage: (v) => code("TrangRam", "trang-ram", tag("TrangRam", v, defaults, ["day"])),
  props: [
    ["day", "number", "", "Day of the lunar month, 1 to 30. 15 is rằm.", "Ngày trong tháng âm, từ 1 đến 30. 15 là rằm."],
    ["size", "number", "160", "Diameter of the moon in px.", "Đường kính mặt trăng tính bằng px."],
    ["color", "string", '"#f6eccd"', "Colour of the lit part.", "Màu phần trăng sáng."],
    ["shade", "string", '"#2a2d3a"', "Colour of the part in shadow.", "Màu phần trăng khuất."],
    ["caption", "boolean", "true", "Show the name and the lunar day under the moon.", "Hiện tên gọi và ngày âm bên dưới."],
    ["glow", "boolean", "true", "Soft light around the moon, strongest when it is full.", "Quầng sáng quanh trăng, rõ nhất lúc trăng tròn."],
  ],
}
export default body
